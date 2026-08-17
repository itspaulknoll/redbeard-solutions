import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const htmlFiles = fs.readdirSync(root)
    .filter((name) => name.endsWith('.html'))
    .sort();
const htmlByFile = new Map(
    htmlFiles.map((file) => [file, fs.readFileSync(path.join(root, file), 'utf8')])
);
const errors = [];

const htmlTags = new Set([
    'a', 'abbr', 'address', 'area', 'article', 'aside', 'audio', 'b', 'base',
    'bdi', 'bdo', 'blockquote', 'body', 'br', 'button', 'canvas', 'caption',
    'cite', 'code', 'col', 'colgroup', 'data', 'datalist', 'dd', 'del',
    'details', 'dfn', 'dialog', 'div', 'dl', 'dt', 'em', 'embed', 'fieldset',
    'figcaption', 'figure', 'footer', 'form', 'h1', 'h2', 'h3', 'h4', 'h5',
    'h6', 'head', 'header', 'hgroup', 'hr', 'html', 'i', 'iframe', 'img',
    'input', 'ins', 'kbd', 'label', 'legend', 'li', 'link', 'main', 'map',
    'mark', 'menu', 'meta', 'meter', 'nav', 'noscript', 'object', 'ol',
    'optgroup', 'option', 'output', 'p', 'param', 'picture', 'pre', 'progress', 'q',
    'rp', 'rt', 'ruby', 's', 'samp', 'script', 'search', 'section', 'select',
    'slot', 'small', 'source', 'span', 'strong', 'style', 'sub', 'summary',
    'sup', 'table', 'tbody', 'td', 'template', 'textarea', 'tfoot', 'th',
    'thead', 'time', 'title', 'tr', 'track', 'u', 'ul', 'var', 'video', 'wbr'
]);
const voidTags = new Set([
    'area', 'base', 'br', 'col', 'embed', 'hr', 'img', 'input', 'link', 'meta',
    'param', 'source', 'track', 'wbr'
]);

function fail(file, message) {
    errors.push(`${file}: ${message}`);
}

function localTarget(fromFile, url) {
    const withoutQuery = url.split('?')[0];
    const [filePart, fragment] = withoutQuery.split('#');
    const targetFile = filePart || fromFile;
    return {
        targetFile: path.normalize(path.join(path.dirname(fromFile), targetFile)),
        fragment
    };
}

function plainText(value) {
    return value
        .replace(/<[^>]+>/g, '')
        .replace(/&#(\d+);/g, (_, number) => String.fromCodePoint(Number(number)))
        .replace(/&#x([\da-f]+);/gi, (_, number) => String.fromCodePoint(Number.parseInt(number, 16)))
        .replaceAll('&amp;', '&')
        .replaceAll('&quot;', '"')
        .replaceAll('&apos;', "'")
        .replaceAll('&lt;', '<')
        .replaceAll('&gt;', '>')
        .replace(/\s+/g, ' ')
        .trim();
}

for (const file of htmlFiles) {
    const html = htmlByFile.get(file);
    const requiredPatterns = [
        ['a title', /<title>[^<]+<\/title>/],
        ['a meta description', /<meta name="description" content="[^"]+">/],
        ['a canonical URL', /<link rel="canonical" href="https:\/\/redbeardtampa\.com\/[^"]*">/],
        ['a favicon', /<link rel="icon" href="favicon\.svg"/],
        ['the shared stylesheet', /<link rel="stylesheet" href="style\.css\?v=\d+">/],
        ['one shared script', /<script src="script\.js\?v=\d+"><\/script>/],
        ['a main content target', /<main id="main-content"/],
        ['a skip link', /<a class="skip-link" href="#main-content">/],
        ['a navigation toggle', /class="nav-toggle"/],
        ['a direct Square link', /href="https:\/\/square\.link\/u\/UMABqVwS\?src=embd"/],
        ['the public phone number', /href="tel:\+18137040374"/]
    ];

    for (const [label, pattern] of requiredPatterns) {
        if (!pattern.test(html)) fail(file, `missing ${label}`);
    }

    if ((html.match(/<h1(?:\s|>)/g) || []).length !== 1) {
        fail(file, 'must contain exactly one h1');
    }
    if (/on(?:click|load|keydown)=/i.test(html)) fail(file, 'contains an inline event handler');
    if (/javascript:void/i.test(html)) fail(file, 'contains a javascript: link');
    if (/square-modal|nav-pay-action/.test(html)) fail(file, 'contains legacy payment modal markup');
    if (/demos\//.test(html)) fail(file, 'contains an obsolete demos reference');

    const tagCounts = new Map();
    for (const match of html.matchAll(/<(\/)?([a-z][a-z0-9-]*)\b[^>]*>/gi)) {
        const closing = Boolean(match[1]);
        const tag = match[2].toLowerCase();
        if (!htmlTags.has(tag)) {
            fail(file, `contains unknown HTML tag <${tag}>`);
            continue;
        }
        if (voidTags.has(tag)) continue;
        const counts = tagCounts.get(tag) || { opening: 0, closing: 0 };
        counts[closing ? 'closing' : 'opening'] += 1;
        tagCounts.set(tag, counts);
    }
    for (const [tag, counts] of tagCounts) {
        if (counts.opening !== counts.closing) {
            fail(file, `has ${counts.opening} opening and ${counts.closing} closing <${tag}> tags`);
        }
    }

    const navMatch = html.match(/<ul id="primary-nav" class="nav-links">([\s\S]*?)<\/ul>/);
    if (!navMatch) {
        fail(file, 'missing the primary navigation list');
    } else {
        const actualNav = [...navMatch[1].matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g)]
            .map((match) => ({
                href: match[1],
                label: plainText(match[2].replace(/<span class="sr-only">[\s\S]*?<\/span>/g, '')),
                current: /\baria-current="page"/.test(match[0])
            }));
        const expectedNav = [
            { href: file === 'index.html' ? '#services' : 'index.html#services', label: 'Services', current: file === 'index.html' },
            { href: 'residential.html', label: 'Residential', current: file === 'residential.html' },
            { href: 'managed-it.html', label: 'Business IT', current: file === 'managed-it.html' },
            { href: 'capabilities.html', label: 'Capabilities', current: file === 'capabilities.html' },
            { href: 'team.html', label: 'About', current: file === 'team.html' },
            { href: 'blog.html', label: 'Blog', current: file === 'blog.html' || file.startsWith('blog-post-') },
            { href: file === 'index.html' ? '#contact' : 'index.html#contact', label: 'Contact', current: false },
            { href: 'https://square.link/u/UMABqVwS?src=embd', label: 'Pay Now', current: false }
        ];
        if (JSON.stringify(actualNav) !== JSON.stringify(expectedNav)) {
            fail(file, 'primary navigation labels, order, or destinations are inconsistent');
        }
    }

    const ids = [...html.matchAll(/\sid="([^"]+)"/g)].map((match) => match[1]);
    for (const id of new Set(ids)) {
        if (ids.filter((value) => value === id).length > 1) fail(file, `duplicate id "${id}"`);
    }

    for (const match of html.matchAll(/<(a|link)\b[^>]*\btarget="_blank"[^>]*>/g)) {
        if (!/\brel="[^"]*\bnoopener\b[^"]*"/.test(match[0])) {
            fail(file, 'target="_blank" link is missing rel="noopener"');
        }
    }

    for (const match of html.matchAll(/\b(?:href|src)="([^"]+)"/g)) {
        const url = match[1].replaceAll('&amp;', '&');
        if (/^(?:https?:|mailto:|tel:|data:|#)/.test(url)) continue;
        const { targetFile, fragment } = localTarget(file, url);
        const absoluteTarget = path.join(root, targetFile);
        if (!fs.existsSync(absoluteTarget)) {
            fail(file, `missing local target "${url}"`);
            continue;
        }
        if (fragment && targetFile.endsWith('.html')) {
            const targetHtml = fs.readFileSync(absoluteTarget, 'utf8');
            const escapedFragment = fragment.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            if (!new RegExp(`\\sid="${escapedFragment}"`).test(targetHtml)) {
                fail(file, `missing fragment "#${fragment}" in ${targetFile}`);
            }
        }
    }

    for (const match of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
        try {
            JSON.parse(match[1]);
        } catch (error) {
            fail(file, `invalid JSON-LD (${error.message})`);
        }
    }
}

for (const file of htmlFiles.filter((name) => /^blog-post-\d+\.html$/.test(name))) {
    const html = htmlByFile.get(file);
    const postNavigation = html.match(/<section class="post-navigation-reader-safe">([\s\S]*?)<\/section>/)?.[1] || '';
    for (const match of postNavigation.matchAll(/<a\b[^>]*href="(blog-post-\d+\.html)"[^>]*>([\s\S]*?)<\/a>/g)) {
        const targetFile = match[1];
        const targetHtml = htmlByFile.get(targetFile);
        const targetTitle = targetHtml?.match(/<h1(?:\s[^>]*)?>([\s\S]*?)<\/h1>/)?.[1];
        if (targetTitle && plainText(match[2]) !== plainText(targetTitle)) {
            fail(file, `article navigation label for ${targetFile} does not match its h1`);
        }
    }
}

const blogIndex = htmlByFile.get('blog.html');
for (const file of htmlFiles.filter((name) => /^blog-post-\d+\.html$/.test(name))) {
    if (!blogIndex.includes(`href="${file}"`)) fail('blog.html', `missing archive link to ${file}`);
}

const sitemap = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8');
for (const file of htmlFiles) {
    const url = file === 'index.html'
        ? 'https://redbeardtampa.com/'
        : `https://redbeardtampa.com/${file}`;
    if (!sitemap.includes(`<loc>${url}</loc>`)) fail('sitemap.xml', `missing ${url}`);
}

if (errors.length > 0) {
    console.error(`Site validation failed with ${errors.length} issue(s):`);
    for (const error of errors) console.error(`- ${error}`);
    process.exit(1);
}

console.log(`Site validation passed for ${htmlFiles.length} HTML pages.`);
