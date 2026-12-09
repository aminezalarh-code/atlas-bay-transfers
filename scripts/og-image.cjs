// Sharing picture (og:image) for every page: node scripts/og-image.cjs <frame.jpg> <out.jpg>
// Frame: ffmpeg -ss 6.2 -i public/media/morocco-hero.mp4 -frames:v 1 frame.jpg. French copy: public/media/og-image-fr.jpg (same layout, French text).
const sharp = require("sharp");
const [frame, out] = process.argv.slice(2);
const W = 1200, H = 630;
const svg = `<svg width="${W}" height="${H}" xmlns="http://www.w3.org/2000/svg">
<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".82"/><stop offset=".6" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity=".1"/></linearGradient></defs>
<rect width="${W}" height="${H}" fill="url(#g)"/>
<rect y="${H - 14}" width="${W}" height="14" fill="#ffc20e"/>
<g transform="translate(70 70) scale(2.2)">
<path d="M14.5 6.5Q15.6 2.5 19.8 2.5h24.4q4.2 0 5.3 4L57 36H7z" fill="#ffc20e" stroke="#111" stroke-width="3" stroke-linejoin="round"/>
<rect x="2" y="36" width="60" height="7" rx="2.5" fill="#111"/>
<text x="32" y="18" text-anchor="middle" font-size="11.5" font-weight="900" fill="#111" font-family="Arial Black, Arial">TAXI</text>
<path d="M12 34 21.5 23l4.5 4.6 6.8-8.6 7.6 8.8 3.6-3.1L52 34z" fill="#111"/>
</g>
<text x="230" y="140" font-family="Segoe UI Black, Arial Black, Arial" font-weight="900" font-size="54" fill="#fff">Atlas<tspan fill="#ffc20e">Taxi</tspan>Transfers</text>
<text x="70" y="300" font-family="Segoe UI Black, Arial Black, Arial" font-weight="900" font-size="66" fill="#fff">Private taxi &amp; airport</text>
<text x="70" y="378" font-family="Segoe UI Black, Arial Black, Arial" font-weight="900" font-size="66" fill="#fff">transfers in Morocco</text>
<text x="72" y="440" font-family="Segoe UI, Arial" font-weight="700" font-size="26" fill="#ffd23f" letter-spacing="3">AGADIR · MARRAKECH · CASABLANCA · RABAT · TANGIER · FES</text>
<rect x="70" y="490" width="430" height="70" rx="16" fill="#ffc20e"/>
<text x="285" y="536" text-anchor="middle" font-family="Segoe UI, Arial" font-weight="800" font-size="28" fill="#111">Book on WhatsApp · 24/7</text>
</svg>`;
sharp(frame).resize(W, H, { fit: "cover" }).composite([{ input: Buffer.from(svg) }]).jpeg({ quality: 82, mozjpeg: true }).toFile(out).then((i) => console.log(i));
