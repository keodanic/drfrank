// Gera a capa de compartilhamento (WhatsApp, Facebook, LinkedIn) em src/app/opengraph-image.jpg
// Uso: node scripts/gerar-capa.mjs
import sharp from "sharp";

const W = 1200, H = 630, SPLIT = 640;
const FOTO = "public/images/frank-robson/Gemini_Generated_Image_429cxu429cxu429c.jpeg";

const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${W}" height="${H}" fill="#1B1C1E"/>
  <rect x="${SPLIT}" width="${W - SPLIT}" height="${H}" fill="#EAE4DA"/>
  <line x1="72" y1="118" x2="112" y2="118" stroke="#B89762" stroke-width="2"/>
  <text x="72" y="210" font-family="Georgia, serif" font-size="68" fill="#F5F2EC">Frank Robson</text>
  <text x="72" y="290" font-family="Georgia, serif" font-style="italic" font-size="64" fill="#B89762">Advocacia</text>
  <text x="74" y="370" font-family="Consolas, monospace" font-size="19" letter-spacing="4" fill="#B89762">ADVOCACIA PREVIDENCIÁRIA</text>
  <text x="74" y="410" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#D0CCC4">BPC/LOAS, Aposentadoria, Salário-Maternidade</text>
  <text x="74" y="442" font-family="Segoe UI, Arial, sans-serif" font-size="24" fill="#D0CCC4">e demais benefícios do INSS</text>
  <text x="74" y="520" font-family="Consolas, monospace" font-size="18" letter-spacing="2" fill="#97928A">OAB/MA 22.988</text>
  <text x="74" y="552" font-family="Consolas, monospace" font-size="18" letter-spacing="2" fill="#97928A">TIMON - MA • ONLINE NO MARANHÃO E PIAUÍ</text>
  <line x1="${SPLIT}" y1="0" x2="${SPLIT}" y2="${H}" stroke="#B89762" stroke-opacity="0.6" stroke-width="2"/>
</svg>`;

const legenda = Buffer.from(`<svg width="${W - SPLIT}" height="56" xmlns="http://www.w3.org/2000/svg">
  <rect width="100%" height="56" fill="#1B1C1E" fill-opacity="0.82"/>
  <rect width="3" height="56" fill="#B89762"/>
  <text x="24" y="36" font-family="Georgia, serif" font-size="22" fill="#F5F2EC">Dr. Frank Robson</text>
  <text x="${W - SPLIT - 24}" y="35" text-anchor="end" font-family="Consolas, monospace" font-size="15" letter-spacing="2" fill="#B89762">OAB/MA 22.988</text>
</svg>`);

const foto = await sharp(FOTO)
  .resize(W - SPLIT - 2, H, { fit: "cover", position: "north" })
  .toBuffer();

await sharp(Buffer.from(svg))
  .composite([
    { input: foto, left: SPLIT + 2, top: 0 },
    { input: legenda, left: SPLIT + 2, top: H - 56 - 28 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile("src/app/opengraph-image.jpg");

console.log("Capa gerada: src/app/opengraph-image.jpg");
