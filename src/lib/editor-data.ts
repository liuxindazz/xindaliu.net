import { dump, load } from 'js-yaml';
import type { ContentData, Publication } from './data';

type NewsItem = ContentData['research_news'][number];

const yamlOptions = { lineWidth: -1 };

function field(form: FormData, name: string) {
  return String(form.get(name) ?? '').trim();
}

function readLink(form: FormData, name: string, label: string) {
  const value = field(form, name);
  if (!value) return undefined;

  const url = URL.canParse(value, location.origin) ? new URL(value, location.origin) : null;
  if (url && !url.username && !url.password) {
    if (value.startsWith('/') && !value.startsWith('//') && !value.includes('\\') && url.origin === location.origin) {
      return value;
    }
    if (/^https:\/\//i.test(value)) return url.href;
  }

  throw new Error(label + '请输入 HTTPS 链接或以 / 开头的站内路径。');
}

export function readPublication(form: FormData): Publication {
  const title = field(form, 'title');
  const venue = field(form, 'venue');
  const year = Number(field(form, 'year'));
  const status = field(form, 'status');

  if (!title || !venue || !Number.isInteger(year) || year < 1000 || year > 9999) {
    throw new Error('请填写论文标题、会议或期刊名称，以及四位年份。');
  }
  if (status !== 'accepted' && status !== 'published') {
    throw new Error('请选择论文状态。');
  }

  const authors = field(form, 'authors').split(/\r?\n/).map((line) => line.trim()).filter(Boolean).map((line) => {
    const name = line.replace(/\s*\*$/, '');
    if (!name) throw new Error('请在通讯作者的星号前填写姓名。');
    return line.endsWith('*') ? { name, corresponding_author: true } : { name };
  });
  const doi = field(form, 'doi').replace(/^https:\/\/(?:dx\.)?doi\.org\//i, '');
  if (doi && !/^10\.\d{4,9}\/\S+$/.test(doi)) {
    throw new Error('请输入有效的 DOI，例如 10.1109/EXAMPLE.2027.123456。');
  }

  return {
    id: crypto.randomUUID(),
    title,
    venue,
    year,
    authors,
    status: status === 'accepted' ? 'Accepted' : undefined,
    paper_url: readLink(form, 'paper_url', 'PDF：'),
    thumbnail: readLink(form, 'thumbnail', '缩略图：'),
    doi: doi || undefined,
    bibtex: field(form, 'bibtex') || undefined,
  };
}

export function readNews(form: FormData): NewsItem {
  const date = field(form, 'date').replace('-', '/');
  const text = field(form, 'text');
  if (!/^[1-9]\d{3}\/(0[1-9]|1[0-2])$/.test(date) || !text) {
    throw new Error('请填写有效的月份和动态正文。');
  }
  return { date, text };
}

const normalize = (text: string) => text.normalize('NFKC').trim().replace(/\s+/g, ' ').toLowerCase();

export function addPublication(source: string, entry: Publication) {
  const publications = load(source) as Publication[];
  if (!Array.isArray(publications)) throw new Error('论文数据格式有误，请在 GitHub 检查 publications.yml。');
  if (publications.some((paper) => paper.year === entry.year && normalize(paper.title) === normalize(entry.title))) {
    throw new Error('该年份已经有同名论文，请先核对论文列表。');
  }
  if (publications.length === 0) return dump([entry], yamlOptions);

  const separator = source.endsWith('\n') ? '' : '\n';
  const updated = source + separator + dump([entry], yamlOptions);
  const parsed = load(updated) as Publication[];
  if (parsed.length !== publications.length + 1 || parsed.at(-1)?.id !== entry.id) {
    throw new Error('无法添加到现有论文列表，请在 GitHub 检查 publications.yml。');
  }
  return updated;
}

export function addNews(source: string, entry: NewsItem) {
  const content = load(source) as ContentData | undefined;
  if (!Array.isArray(content?.research_news)) throw new Error('研究动态数据格式有误，请在 GitHub 检查 content.yml。');
  if (content.research_news.some((item) => item.date === entry.date && normalize(item.text) === normalize(entry.text))) {
    throw new Error('这个月已添加过同一条动态，请先核对首页。');
  }

  const header = /^research_news:[ \t]*\r?\n/m;
  if (content.research_news.length === 0 || !header.test(source)) {
    return dump({ ...content, research_news: [entry, ...content.research_news] }, yamlOptions);
  }

  const block = dump([entry], yamlOptions).replace(/^(?=.)/gm, '  ');
  const updated = source.replace(header, (line) => line + block);
  const parsed = load(updated) as ContentData;
  if (parsed.research_news.length !== content.research_news.length + 1 || parsed.research_news[0]?.text !== entry.text) {
    throw new Error('无法添加到现有研究动态，请在 GitHub 检查 content.yml。');
  }
  return updated;
}
