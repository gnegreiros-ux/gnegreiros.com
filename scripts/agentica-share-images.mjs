#!/usr/bin/env node
// Draws the 1200×630 pictures shown when someone shares the link of the
// Agentica video or presentation (Open Graph). Source: the cover of the
// presentation in public/, so the pictures follow its title and fonts.
// Run again after changing that cover: node scripts/agentica-share-images.mjs
import path from 'node:path';
import puppeteer from 'puppeteer-core';
import { Launcher } from 'chrome-launcher';

const PUBLIC = new URL('../public/', import.meta.url).pathname;
const PLAY = '<svg viewBox="0 0 24 24" width="34" height="34" fill="currentColor"><path d="M7 4.5v15l12-7.5z"/></svg>';
const SLIDES =
	'<svg viewBox="0 0 24 24" width="34" height="34" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 3h20M21 3v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V3M7 21l5-5 5 5"/></svg>';

const LOCALES = [
	{ dir: '', video: 'Video, 1 min 55 s', presentation: 'Presentation, 17 slides' },
	{ dir: 'fr', video: 'Vidéo, 1 min 55 s', presentation: 'Présentation, 17 diapositives' },
	{ dir: 'pt-br', video: 'Vídeo, 1 min 55 s', presentation: 'Apresentação, 17 slides' },
];

const CSS = `
	#foot, .cover .small { display: none !important; }
	:root { --foot: 0px !important; }
	.slide { padding-block: 0 !important; }
	.cover p { font-size: 25px !important; margin-top: 24px !important; }
	#share-tag { display: flex; align-items: center; gap: 12px; width: fit-content; margin-top: 36px;
		padding: 12px 24px 12px 18px; border-radius: 999px; background: #fff; color: #0d3d38;
		font-size: 28px; font-weight: 700; line-height: 1.2; }
`;

const browser = await puppeteer.launch({ executablePath: Launcher.getInstallations()[0], headless: true });
try {
	await Promise.all(
		LOCALES.flatMap(({ dir, ...labels }) =>
			['video', 'presentation'].map(async (kind) => {
				const page = await browser.newPage();
				await page.setViewport({ width: 1200, height: 630 });
				await page.emulateMediaFeatures([{ name: 'prefers-reduced-motion', value: 'reduce' }]);
				// Before the deck measures itself, so its dots land in the final layout.
				await page.evaluateOnNewDocument(
					(css, html) => {
						document.addEventListener('DOMContentLoaded', () => {
							document.head.insertAdjacentHTML('beforeend', `<style>${css}</style>`);
							document
								.querySelector('.cover > div:last-child')
								.insertAdjacentHTML('beforeend', `<div id="share-tag">${html}</div>`);
						});
					},
					CSS,
					`${kind === 'video' ? PLAY : SLIDES}<span>${labels[kind]}</span>`,
				);
				await page.goto(`file://${path.join(PUBLIC, dir, 'agentica/presentation/index.html')}`);
				await page.evaluate(() => document.fonts.ready);
				await new Promise((r) => setTimeout(r, 6000)); // the dots settle into the logo
				const out = path.join(PUBLIC, dir, `agentica/share-${kind}.jpg`);
				await page.screenshot({ path: out, type: 'jpeg', quality: 88 });
				console.log(`  ✓ ${path.relative(PUBLIC, out)}`);
			}),
		),
	);
} finally {
	await browser.close();
}
