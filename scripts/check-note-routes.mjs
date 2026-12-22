import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { readFile, readdir } from "node:fs/promises";
import { basename, join, resolve } from "node:path";

const projectRoot = resolve(import.meta.dirname, "..");
const notesDirectory = join(projectRoot, "content", "notes");
const port = 8787;
const baseUrl = `http://127.0.0.1:${port}`;
const wranglerCommand = process.platform === "win32" ? "wrangler.cmd" : "wrangler";
const noteFiles = (await readdir(notesDirectory))
	.filter((fileName) => fileName.endsWith(".md"))
	.sort();

if (noteFiles.length === 0) {
	throw new Error("検証対象のMarkdownノートがありません。");
}

const notes = await Promise.all(
	noteFiles.map(async (fileName) => {
		const source = await readFile(join(notesDirectory, fileName), "utf8");
		const title = source.match(/^title:\s*(.+)$/m)?.[1]?.trim();

		if (!title) {
			throw new Error(`${fileName}: titleを読み取れません。`);
		}

		return {
			id: basename(fileName, ".md"),
			title,
		};
	}),
);

function checkHeadingLinks(html, path) {
	// 本文の外にあるナビゲーションやメモの見出しは対象外。
	const content = html.match(/<section\b[^>]*\saria-label="本文"[^>]*>([\s\S]*?)<\/section>/)?.[1];
	assert.ok(content, `${path}: 本文が見つかりません。`);

	const toc = content.match(/<nav\b[^>]*>([\s\S]*?)<\/nav>/)?.[1];
	const targets = Array.from((toc ?? "").matchAll(/<a\b[^>]*\shref="([^"]*)"/g), (match) => match[1]);
	const ids = new Set();

	for (const [, attributes, innerHtml] of content.matchAll(/<h[23]\b([^>]*)>([\s\S]*?)<\/h[23]>/g)) {
		const id = attributes.match(/\sid="([^"]+)"/)?.[1];
		assert.ok(id, `${path}: 本文の${ids.size + 1}番目の見出しにIDがありません。`);
		assert.ok(!ids.has(id), `${path}: 見出しID「${id}」が重複しています。`);
		ids.add(id);

		// 見出し内の通常のMarkdownリンクと、見出し自身へのリンクを区別する。
		const link = innerHtml.match(/<a\b[^>]*\saria-label="[^"]*へのリンク"[^>]*>/)?.[0];
		assert.equal(link?.match(/\shref="([^"]*)"/)?.[1], `#${id}`, `${path}: 「${id}」の見出しリンクが不正です。`);
	}

	assert.deepEqual(targets, Array.from(ids, (id) => `#${id}`), `${path}: 目次と本文の見出しが一致しません。`);
}

const wrangler = spawn(
	wranglerCommand,
	[
		"dev",
		"--local",
		"--port",
		String(port),
		"--inspector-port",
		"9230",
		"--show-interactive-dev-session=false",
	],
	{
		cwd: projectRoot,
		env: {
			...process.env,
			PATH: `${join(projectRoot, "node_modules", ".bin")}:${process.env.PATH ?? ""}`,
		},
		stdio: ["ignore", "pipe", "pipe"],
	},
);

let output = "";

function appendOutput(chunk) {
	const text = chunk.toString();
	output += text;
	process.stdout.write(text);
}

wrangler.stdout.on("data", appendOutput);
wrangler.stderr.on("data", appendOutput);

const ready = new Promise((resolveReady, rejectReady) => {
	const timeout = setTimeout(() => {
		rejectReady(new Error(`Wranglerの起動がタイムアウトしました。\n${output}`));
	}, 30_000);

	function checkReady(chunk) {
		if (chunk.toString().includes("Ready on")) {
			clearTimeout(timeout);
			wrangler.stdout.off("data", checkReady);
			wrangler.stderr.off("data", checkReady);
			resolveReady();
		}
	}

	wrangler.stdout.on("data", checkReady);
	wrangler.stderr.on("data", checkReady);

	wrangler.once("exit", (code) => {
		clearTimeout(timeout);
		rejectReady(new Error(`Wranglerが起動前に終了しました（終了コード: ${code}）。\n${output}`));
	});
});

try {
	await ready;

	for (const note of notes) {
		const response = await fetch(`${baseUrl}/notes/${note.id}`);
		const body = await response.text();
		const expectedTitle = `<title>${note.title} | Tech Notes</title>`;

		if (!response.ok || !body.includes(expectedTitle)) {
			throw new Error(`/notes/${note.id} の表示確認に失敗しました（HTTP ${response.status}）。`);
		}

		checkHeadingLinks(body, `/notes/${note.id}`);
		console.log(`✓ ${response.status} /notes/${note.id}`);
	}

	console.log(`${notes.length}件のノート詳細ページを確認しました。`);
} finally {
	wrangler.kill("SIGTERM");
}
