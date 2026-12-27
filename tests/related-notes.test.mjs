import assert from "node:assert/strict";
import { test } from "node:test";
import { selectRelatedNotes } from "../src/lib/related-notes.ts";

const current = { id: "current", category: "学習", tags: ["Git", "GitHub"] };

test("カテゴリを問わず共通タグの多い順に選び、同じカテゴリの記事で補う", () => {
	const sameCategory = { id: "vim", category: "学習", tags: ["Vim"] };
	const oneTag = { id: "branch", category: "学習", tags: ["Git"] };
	const twoTags = { id: "pr", category: "設定手順", tags: ["GitHub", "Git"] };

	assert.deepEqual(selectRelatedNotes(current, [sameCategory, oneTag, twoTags]), [
		twoTags,
		oneTag,
		sameCategory,
	]);
});

test("現在の記事は同じIDの別オブジェクトでも除外する", () => {
	const other = { ...current, id: "other" };
	assert.deepEqual(selectRelatedNotes(current, [{ ...current }, other]), [other]);
});

test("共通タグ数が同じ記事は一覧の順序を維持し、上位3件だけを返す", () => {
	const notes = ["a", "b", "c"].map((id) => ({ ...current, id, tags: ["Git"] }));
	const best = { ...current, id: "best" };

	assert.deepEqual(selectRelatedNotes(current, [...notes, best]), [best, notes[0], notes[1]]);
});

test("タグがない記事には同じカテゴリの記事だけを返す", () => {
	const sameCategory = { ...current, id: "other" };
	const differentCategory = { id: "setup", category: "設定手順", tags: [] };

	assert.deepEqual(selectRelatedNotes({ ...current, tags: [] }, [differentCategory, sameCategory]), [
		sameCategory,
	]);
});

test("共通タグも同じカテゴリの記事もなければ空配列を返す", () => {
	const unrelated = { id: "vim", category: "備忘録", tags: ["Vim"] };
	assert.deepEqual(selectRelatedNotes(current, [current, unrelated]), []);
});
