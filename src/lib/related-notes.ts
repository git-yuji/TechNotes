import type { Note } from "@/types/note";

export function selectRelatedNotes(current: Note, notes: readonly Note[]): Note[] {
	const tags = new Set(current.tags);

	return notes
		.filter((note) => note.id !== current.id)
		.map((note) => ({
			note,
			sharedTags: note.tags.filter((tag) => tags.has(tag)).length,
		}))
		.filter(({ note, sharedTags }) => sharedTags > 0 || note.category === current.category)
		// 共通タグ数が同じ場合はノート一覧の順序を維持する。
		.sort((a, b) => b.sharedTags - a.sharedTags)
		.slice(0, 3)
		.map(({ note }) => note);
}
