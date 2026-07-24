import fs from 'node:fs';
import path from 'node:path';

const root = process.cwd();
const htmlFiles = fs.readdirSync(root)
    .filter((name) => name.endsWith('.html'))
    .sort();
const errors = [];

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

for (const file of htmlFiles) {
    const html = fs.readFileSync(path.join(root, file), 'utf8');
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

const blogIndex = fs.readFileSync(path.join(root, 'blog.html'), 'utf8');
for (let number = 1; number <= 12; number += 1) {
    const file = `blog-post-${number}.html`;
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
