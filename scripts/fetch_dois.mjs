const titles = [
  ["gear-classical-paintings", "GEAR: Reconstruction of Classical Paintings via Geometry Grounding and Appearance Restitution"],
  ["svg-to-dsvg-cybersickness", "From SVG to DSVG: Leveraging Foveal Visual Cues to Mitigate Cybersickness in Redirected Walking"],
  ["knowledge-injected-prompt-tuning", "Knowledge-injected prompt tuning with semantic regularization for fine-grained image recognition"],
  ["point-cloud-masked-autoencoder", "Attention-guided multi-scale local reconstruction for point clouds via masked autoencoder self-supervised learning"],
  ["structured-condensed-prompt", "Structured-condensed prompt tuning in vision-language models for fine-grained image recognition"],
  ["inswav-porcelain", "InSwAV: involution enhanced feature clustering and swapped assignments for porcelain relic microscopic image classification"],
  ["hypergraph-ar-assembly", "From Structure to Semantics: Hypergraph-Based AR Assembly Guidance with LLM-Mediated Narration"],
  ["walking-in-the-wild", "Walking in the Wild: Safe and Natural Redirected Walking in Open Physical Spaces"],
  ["blockchain-cultural-heritage", "Blockchain in digital cultural heritage resources: technological integration, consensus mechanisms, and future directions"],
  ["ai-pest-disease-recognition", "Solutions and challenges in AI-based pest and disease recognition"],
  ["cmff-point-cloud-completion", "CMFF: Cross-modal feature fusion network for robust point cloud completion"],
  ["vr-cultural-heritage-cn", "文化遗产保护中虚拟现实技术研究进展"],
  ["porcelain-microscopic-gcn", "Multiple channel GCN with multiple directional Gaussian for porcelain microscopic image classification"],
  ["scene-aware-foveated-nerf", "Scene-aware foveated neural radiance fields"],
  ["mixed-reality-scene-layout", "Real-scene-constrained virtual scene layout synthesis for mixed reality"],
  ["multi-granularity-hierarchical", "Multi-granularity sequence generation for hierarchical image classification"],
  ["vr-museum-guide", "Where Should a Virtual Guide Stand in a VR Museum?"],
  ["feature-suppressed-contrast", "Feature-suppressed contrast for self-supervised food pre-training"],
  ["transformer-peak-suppression", "Transformer with peak suppression and knowledge guidance for fine-grained image recognition"],
  ["distant-object-vr", "Distant object manipulation with adaptive gains in virtual reality"],
  ["plant-disease-benchmark", "Plant disease recognition: A large-scale benchmark dataset and a visual region and loss reweighting approach"],
  ["supercook-recipe", "Being a supercook: Joint food attributes and multimodal content modeling for recipe retrieval and exploration"],
  ["rgbd-scene-classification", "RGB-D scene classification via heterogeneous model fusion"],
  ["nwu-journal-prompt-learning", "面向非遗美术图像分类的提示学习方法"],
];

const sleep = (ms) => new Promise(r => setTimeout(r, ms));

for (const [id, title] of titles) {
  try {
    const url = `https://api.crossref.org/works?query.bibliographic=${encodeURIComponent(title)}&rows=3`;
    const res = await fetch(url);
    const data = await res.json();
    const items = data.message.items || [];
    const best = items[0];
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
  } catch (e) {
    console.log(`ID: ${id} ERROR ${e.message}`);
  }
  await sleep(300);
}
