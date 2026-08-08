const titles = [
  ["hypergraph-ar-assembly", "From Structure to Semantics: Hypergraph-Based AR Assembly Guidance with LLM-Mediated Narration"],
  ["walking-in-the-wild", "Walking in the Wild: Safe and Natural Redirected Walking in Open Physical Spaces"],
  ["porcelain-microscopic-gcn", "Multiple channel GCN with multiple directional Gaussian for porcelain microscopic image classification"],
  ["scene-aware-foveated-nerf", "Scene-aware foveated neural radiance fields"],
  ["nwu-journal-prompt-learning", "面向非遗美术图像分类的提示学习方法"],
  ["gear-classical-paintings", "GEAR Reconstruction of Classical Paintings Geometry Grounding Appearance Restitution"],
];

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

for (const [id, title] of titles) {
  for (let attempt = 0; attempt < 3; attempt++) {
    try {
      const url = `https://api.crossref.org/works?query.bibliographic=${encodeURIComponent(title)}&rows=5`;
      const res = await fetch(url);
      const data = await res.json();
      const items = data.message.items || [];
      let best = null;
      for (const it of items) {
        const t = (it.title && it.title[0] || "").toLowerCase();
        if (t.includes("hypergraph") && t.includes("assembly")) { best = it; break; }
        if (t.includes("walking in the wild")) { best = it; break; }
        if (t.includes("porcelain") && t.includes("gaussian")) { best = it; break; }
        if (t.includes("foveated") && t.includes("neural radiance")) { best = it; break; }
        if (t.includes("非遗") && t.includes("提示学习")) { best = it; break; }
        if (t.includes("gear") && t.includes("classical paintings")) { best = it; break; }
      }
      if (!best) best = items[0];
      const doi = best?.DOI || "";
      const publisher = best?.publisher || "";
      const container = best?.["container-title"]?.[0] || "";
      const vol = best?.volume || "";
      const iss = best?.issue || "";
      const pp = best?.["page"] || "";
      console.log(`ID: ${id}`);
      console.log(`  DOI: ${doi}`);
      console.log(`  Publisher: ${publisher}`);
      console.log(`  Container: ${container}`);
      console.log(`  Vol/Issue/Pages: ${vol} / ${iss} / ${pp}`);
      console.log(`  Title0: ${best?.title?.[0] || ""}`);
      console.log("");
      break;
    } catch (e) {
      console.log(`ID: ${id} attempt ${attempt} ERROR ${e.message}`);
      await sleep(500);
    }
  }
  await sleep(300);
}
