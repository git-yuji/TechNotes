import assert from "node:assert/strict";
import { test } from "node:test";
import { extractMarkdownHeadings } from "../src/lib/markdown-headings.ts";

test("H2・H3だけを出現順に抽出し、日本語と全角英数字を含むIDを正規化する", () => {
	const markdown = [
		"# タイトル",
		"## Ｎｏｄｅ.js の設定！ ##",
		"本文",
		"### 手順１",
		"#### 補足",
		"##空白なし",
		"## ",
	].join("\n");

	assert.deepEqual(extractMarkdownHeadings(markdown), [
		{ level: 2, text: "Ｎｏｄｅ.js の設定！", id: "nodejs-の設定", offset: markdown.indexOf("## Ｎ") },
		{ level: 3, text: "手順１", id: "手順1", offset: markdown.indexOf("### 手順") },
	]);
});

test("正規化後のIDが重複するとH2・H3を通して連番を付ける", () => {
	const headings = extractMarkdownHeadings("## API\n### API\n## api\n### API の例");

	assert.deepEqual(headings.map(({ id }) => id), ["api", "api-2", "api-3", "api-の例"]);
});

test("見出し名が先に生成した連番付きIDと重なる場合はその見出し名に連番を付ける", () => {
	const headings = extractMarkdownHeadings("## 手順\n### 手順\n## 手順-2");

	assert.deepEqual(headings.map(({ id }) => id), ["手順", "手順-2", "手順-2-2"]);
});

test("連番付きIDが先に別の見出しで使われている場合は次の連番を使う", () => {
	const headings = extractMarkdownHeadings("### 手順-2\n### 手順\n## 手順");

	assert.deepEqual(headings.map(({ id }) => id), ["手順-2", "手順", "手順-3"]);
});

test("インラインコードとMarkdownリンクはコードの内容とリンクテキストを使う", () => {
	const markdown = "## `npm ci` と [Node.js](https://nodejs.org/)";

	assert.deepEqual(extractMarkdownHeadings(markdown), [
		{ level: 2, text: "npm ci と Node.js", id: "npm-ci-と-nodejs", offset: 0 },
	]);
});

test("バッククォート・チルダのコードブロック内は無視し、閉じた後の見出しを抽出する", () => {
	const markdown = [
		"````md",
		"## 例",
		"```",
		"### 例",
		"````",
		"~~~",
		"## 例",
		"~~~",
		"## 例",
	].join("\n");

	assert.deepEqual(extractMarkdownHeadings(markdown), [
		{ level: 2, text: "例", id: "例", offset: markdown.lastIndexOf("## 例") },
	]);
});

test("CRLFでは改行を2文字として本文中の見出し位置を返す", () => {
	const markdown = "本文\r\n## 概要\r\n\r\n### 詳細";

	assert.deepEqual(extractMarkdownHeadings(markdown), [
		{ level: 2, text: "概要", id: "概要", offset: 4 },
		{ level: 3, text: "詳細", id: "詳細", offset: 13 },
	]);
});
