// Látogatószámláló: 526-ról indul (Pisti kérése, 2026-12-21).
// A tényleges látogatásokat külső számláló méri, ehhez adjuk az induló értéket.
export default async function handler(req, res) {
  try {
    const r = await fetch('https://visitor-badge.laobi.icu/badge?page_id=rezsimentes-telkek.vercel.app');
    const svg = await r.text();
    const nums = [...svg.matchAll(/>(\d+)</g)].map(m => parseInt(m[1], 10));
    const visits = nums.length ? Math.max(...nums) : 1;
    res.setHeader('Cache-Control', 'no-store');
    res.status(200).json({ value: 521 + visits });
  } catch (e) {
    res.status(200).json({ value: 526 });
  }
}
