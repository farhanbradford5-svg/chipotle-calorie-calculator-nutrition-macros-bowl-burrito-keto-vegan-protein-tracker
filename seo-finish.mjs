/**
 * Last step of the build. It checks and completes what search engines read on every page:
 *  - drops HowTo markup, which Google no longer supports
 *  - gives the main schema item a date, a language and an author
 *  - shows who made the page and when, if the page itself does not
 *  - keeps Cloudflare from turning mail links into /cdn-cgi/ links that crawlers cannot open
 * Settings are in the call in the build config. Dates change only when a page really changes.
 */
import fs from 'node:fs';
import path from 'node:path';
const TYPES = /^(WebPage|WebApplication|SoftwareApplication|Article|TechArticle|LearningResource|AboutPage|ContactPage|CollectionPage|MedicalWebPage|Dataset)$/, PAGE = /^(WebPage|WebApplication|SoftwareApplication|Article|TechArticle|AboutPage|ContactPage|CollectionPage|MedicalWebPage)$/;
const UTILITY = /^\/(contact|privacy|privacy-policy|terms|terms-of-use|terms-of-service|disclaimer|editorial-policy|cookie-policy|sitemap|accessibility)\/?$/; // no byline needed here
const WORD = { en: 'Calculator', es: 'Calculadora', fr: 'Calculateur', de: 'Rechner', it: 'Calcolatore', pt: 'Calculadora', ru: 'Калькулятор', ar: 'الحاسبة', hi: 'कैलकुलेटर', ja: '計算ツール', zh: '计算器', ko: '계산기', id: 'Kalkulator', tr: 'Hesaplayıcı', pl: 'Kalkulator', sv: 'Kalkylator', nl: 'Rekenmachine', ms: 'Kalkulator', bg: 'Калкулатор', bn: 'ক্যালকুলেটর', th: 'เครื่องคำนวณ', vi: 'Máy tính', tl: 'Calculator' };
const list = (x) => (Array.isArray(x) ? x : [x]), is = (n, re) => list(n?.['@type'] ?? []).some((t) => re.test(t));
export function finish(html, where, o) {
    if (/<meta[^>]+robots[^>]+noindex/i.test(html) || !/<link[^>]+canonical/i.test(html)) return html;
    const url = html.match(/<link[^>]+rel="?canonical"?[^>]*href="?([^"\s>]+)/i)?.[1] ?? o.site + where, lang = html.match(/<html[^>]*\blang="?([\w-]+)/i)?.[1] ?? 'en', date = o.dates?.[where] ?? o.date, author = { '@type': 'Person', name: 'Muhammad Farhan', url: o.site + o.about, sameAs: ['https://www.linkedin.com/in/digitalfarhan/'] };
    let main = null; const blocks = [];
    html = html.replace(/<script([^>]*application\/ld\+json[^>]*)>([\s\S]*?)<\/script>/gi, (all, attr, text) => { let j; try { j = JSON.parse(text); } catch { throw new Error(`Broken schema on ${where}`); } const nodes = (Array.isArray(j) ? j : j['@graph'] ?? [j]).filter((n) => !is(n, /^HowTo$/)); if (!nodes.length) return ''; main ??= nodes.find((n) => is(n, PAGE)); blocks.push({ attr, j, nodes }); return `\u0000${blocks.length - 1}\u0000`; });
    if (main && o.dates?.[where] > (main.dateModified ?? '').slice(0, 10)) { const long = new Date(`${date}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }); main.dateModified = date; html = html.replace(/<time([^>]*)datetime="?20\d\d-\d\d-\d\d"?([^>]*)>[A-Z][a-z]+ \d{1,2}, 20\d\d<\/time>/, `<time$1datetime="${date}"$2>${long}</time>`); }
    if (main) { main.dateModified ??= date; if (!main.author || is(main.author, /^Organization$/)) main.author = author; main.inLanguage ??= lang; }
    const put = (b) => { const j = Array.isArray(b.j) ? b.nodes : b.j['@graph'] ? { ...b.j, '@graph': b.nodes } : b.nodes[0]; return `<script${b.attr}>${JSON.stringify(j).replace(/</g, '\\u003c')}</script>`; };
    html = html.replace(/\u0000(\d+)\u0000/g, (_, i) => put(blocks[i]));
    if (!main) { const title = html.match(/<title[^>]*>([^<]*)/i)?.[1].replace(/&amp;/g, '&').replace(/&#39;|&#x27;/g, "'").replace(/&quot;|&#34;/g, '"') ?? ''; html = html.replace('</head>', `<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@type': 'WebPage', name: title, url, inLanguage: lang, dateModified: date, author }).replace(/</g, '\\u003c')}</script></head>`); }
    const seen = (main?.dateModified ?? date).slice(0, 10), body = html.slice(html.search(/<body/i)).replace(/<script[\s\S]*?<\/script>/gi, '');
    if (o.byline && !/Muhammad Farhan/.test(body.replace(/<footer[\s\S]*$/i, '')) && !UTILITY.test(where)) {
        const day = new Date(`${seen}T12:00:00Z`).toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }), link = `<a href="${o.about}" rel="author">Muhammad Farhan</a>`, dated = /<time\b|(?:Updated|Checked|Reviewed|reviewed|checked|updated)[^<]{0,25}20\d\d/.test(body), en = lang.startsWith('en');
        const line = `<p class="sf-by">${en ? 'By ' : ''}${link}${dated ? '' : en ? `. Updated <time datetime="${seen}">${day}</time>` : ` · <time datetime="${seen}">${seen}</time>`}${en ? '.' : ''}</p>`; let done = false;
        html = html.replace(/<\/h1>/i, () => { done = true; return `</h1>${line}`; }); if (done) html = html.replace('</head>', '<style>.sf-by{font-size:.9rem;line-height:1.5;margin:.4rem 0 .8rem;opacity:.9}.sf-by a{color:inherit}</style></head>');
    }
    // a panel heading (h3) straight after the h1 gets its missing h2, for screen readers
    const word = WORD[lang.slice(0, 2)]; if (word) html = html.replace(/(<\/h1>)((?:(?!<h[1-6]\b)[\s\S])*<h3\b)/i, (_, a, b) => `${a}<h2 style="position:absolute;width:1px;height:1px;overflow:hidden;clip-path:inset(50%);margin:0">${/sitemap/.test(where) ? 'All pages' : word}</h2>${b}`);
    return html.replace(/(?<!<!--email_off-->)<a\b[^>]*href="mailto:[\s\S]*?<\/a>/gi, (m) => `<!--email_off-->${m}<!--/email_off-->`);
}
export function finishFolder(dir, o) {
    let n = 0; (function walk(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); if (e.isDirectory()) walk(p); else if (e.name.endsWith('.html')) { const rel = '/' + path.relative(dir, p).split(path.sep).join('/'), where = rel.replace(/\/index\.html$/, '/').replace(/^\/index\.html$/, '/').replace(/\.html$/, ''), a = fs.readFileSync(p, 'utf8'), b = finish(a, where, o); if (a !== b) { fs.writeFileSync(p, b); n++; } } } })(dir);
    const map = path.join(dir, 'sitemap.xml'); if (fs.existsSync(map)) { let x = fs.readFileSync(map, 'utf8'); for (const [where, day] of Object.entries(o.dates ?? {})) x = x.replace(new RegExp(`(<loc>${o.site}${where}</loc>\\s*<lastmod>)[^<]*`), `$1${day}`); fs.writeFileSync(map, x); }
    return n;
}
export default (o) => ({ name: 'seo-finish', hooks: { 'astro:build:done': ({ dir, logger }) => logger.info(`${finishFolder(new URL(dir).pathname, o)} pages completed`) } });
