import { addNews, addPublication, readNews, readPublication } from '../lib/editor-data';

const repository = 'liuxindazz/xindaliu.net';
const branch = 'main';
const tokenInput = document.querySelector<HTMLInputElement>('#github-token')!;
const forms = Array.from(document.querySelectorAll<HTMLFormElement>('form[data-editor]'));
const submitButtons = forms.map((form) => form.querySelector<HTMLButtonElement>('button[type="submit"]')!);
let saving = false;

function getChange(form: HTMLFormElement) {
  const fields = new FormData(form);
  if (form.dataset.editor === 'publication') {
    const entry = readPublication(fields);
    return {
      path: 'src/data/publications.yml',
      message: 'Add publication',
      update: (source: string) => addPublication(source, entry),
    };
  }

  const entry = readNews(fields);
  return {
    path: 'src/data/content.yml',
    message: 'Add research news',
    update: (source: string) => addNews(source, entry),
  };
}

async function request(url: string, token: string, body?: string) {
  let response: Response;
  try {
    response = await fetch(url, {
      method: body ? 'PUT' : 'GET',
      headers: {
        Accept: 'application/vnd.github+json',
        Authorization: 'Bearer ' + token,
        'X-GitHub-Api-Version': '2026-03-10',
        ...(body && { 'Content-Type': 'application/json' }),
      },
      body,
      cache: 'no-store',
      credentials: 'omit',
      redirect: 'error',
      signal: AbortSignal.timeout(20000),
    });
  } catch {
    throw new Error(body
      ? '未收到提交结果。请先查看 GitHub 提交记录，再决定是否重试。'
      : '无法连接 GitHub，请检查网络后重试。');
  }

  if (response.ok) return response;
  if (response.status === 401) throw new Error('GitHub 未接受此令牌，请检查令牌是否正确或已过期。');
  if (response.status === 403 || response.status === 404) {
    throw new Error('GitHub 拒绝了请求。请确认令牌选中了 xindaliu.net，并授予 Contents 的读写权限。');
  }
  if (response.status === 409) {
    throw new Error('有其他提交刚更新了文件。表单内容已保留，请再次提交以读取最新版本。');
  }
  throw new Error('GitHub 提交请求失败（HTTP ' + response.status + '）。可在仓库中查看提交和分支权限。');
}

async function save(form: HTMLFormElement) {
  if (saving) return;

  const status = form.querySelector<HTMLElement>('[data-save-status]')!;
  const commitLink = form.querySelector<HTMLAnchorElement>('[data-commit-link]')!;
  const fields = form.querySelector('fieldset')!;
  const token = tokenInput.value.trim();
  status.textContent = '';
  status.classList.remove('error');
  commitLink.hidden = true;

  if (!/^github_pat_[A-Za-z0-9_]+$/.test(token)) {
    status.textContent = '请先在上方填写 GitHub 细粒度令牌。';
    status.classList.add('error');
    tokenInput.focus();
    return;
  }

  try {
    const change = getChange(form);
    saving = true;
    fields.disabled = true;
    submitButtons.forEach((button) => { button.disabled = true; });
    status.textContent = '正在提交到 GitHub…';

    const url = 'https://api.github.com/repos/' + repository + '/contents/' + change.path;
    const current = await request(url + '?ref=' + branch, token);
    const file: { type?: string; sha?: string; encoding?: string; content?: string } = await current.json();
    if (file.type !== 'file' || file.encoding !== 'base64' || !file.sha || typeof file.content !== 'string') {
      throw new Error('GitHub 返回的源文件无法读取，请在仓库中检查该文件。');
    }
    const source = new TextDecoder().decode(Uint8Array.from(atob(file.content), (char) => char.charCodeAt(0)));
    const updated = change.update(source);
    const encoded = btoa(Array.from(new TextEncoder().encode(updated), (byte) => String.fromCharCode(byte)).join(''));

    const response = await request(url, token, JSON.stringify({
      message: change.message,
      branch,
      sha: file.sha,
      content: encoded,
    }));
    const saved: { commit?: { sha?: string } } = await response.json();
    const sha = saved.commit?.sha;
    if (sha && /^[a-f0-9]{40}$/i.test(sha)) {
      commitLink.href = 'https://github.com/' + repository + '/commit/' + sha;
      commitLink.hidden = false;
    }
    status.textContent = '已提交。GitHub Pages 将自动发布。';
    form.reset();
  } catch (error) {
    status.textContent = error instanceof Error ? error.message : '提交未完成，请重试。';
    status.classList.add('error');
  } finally {
    saving = false;
    fields.disabled = false;
    submitButtons.forEach((button) => { button.disabled = false; });
  }
}

const today = new Date();
const month = String(today.getMonth() + 1).padStart(2, '0');
document.querySelector<HTMLInputElement>('#news-date')!.defaultValue = String(today.getFullYear()) + '-' + month;

forms.forEach((form) => {
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    void save(form);
  });
});
submitButtons.forEach((button) => { button.disabled = false; });
