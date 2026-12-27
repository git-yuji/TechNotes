import type { Metadata } from "next";
import Link from "next/link";
import { NoteCard } from "@/components/note-card";
import { NoteTags } from "@/components/note-tags";
import { notFound } from "next/navigation";
import { MarkdownContent } from "@/components/markdown-content";
import { getNoteById, getNoteIds, getNotes } from "@/lib/notes";
import { selectRelatedNotes } from "@/lib/related-notes";

type NoteDetailPageProps = {
	params: Promise<{ id: string }>;
};

export function generateStaticParams() {
	return getNoteIds().map((id) => ({ id }));
}

const dateFormatter = new Intl.DateTimeFormat("ja-JP", {
	year: "numeric",
	month: "long",
	day: "numeric",
	timeZone: "Asia/Tokyo",
});

function formatDate(date: string) {
	return dateFormatter.format(new Date(`${date}T00:00:00+09:00`));
}

export async function generateMetadata({ params }: NoteDetailPageProps): Promise<Metadata> {
	const { id } = await params;
	const note = await getNoteById(id);

	if (!note) {
		return {
			title: "ノートが見つかりません | Tech Notes",
		};
	}

	return {
		title: `${note.title} | Tech Notes`,
		description: note.memo ?? `${note.category}に関する技術ノート`,
		alternates: {
			canonical: `/notes/${note.id}`,
		},
	};
}

function NotesBackLink() {
	return (
		<nav className="text-sm font-semibold text-accent">
			<Link href="/" className="inline-block py-2 hover:underline">← ノート一覧へ戻る</Link>
		</nav>
	);
}

export default async function NoteDetailPage({ params }: NoteDetailPageProps) {
	const { id } = await params;
	const note = await getNoteById(id);

	if (!note) {
		notFound();
	}

	const relatedNotes = selectRelatedNotes(note, await getNotes());

	return (
		<main className="mx-auto max-w-4xl px-4 py-8 sm:px-8 sm:py-12">
			<NotesBackLink />

			<article className="my-6 wrap-anywhere">
				<header className="panel p-5 sm:p-8">
					<Link href={{ pathname: "/", query: { category: note.category } }} className="category">
						{note.category}
					</Link>
					<h1 className="mt-4 mb-3 text-2xl leading-normal font-bold tracking-tight sm:text-4xl">
						{note.title}
					</h1>
					<NoteTags tags={note.tags} />

					<dl className="mt-7 flex flex-wrap gap-x-8 gap-y-3 border-t border-line pt-5 text-sm">
						<div>
							<dt className="text-xs font-medium text-muted">作成日</dt>
							<dd className="mt-1 text-slate-600 dark:text-slate-300">
								<time dateTime={note.createdAt}>{formatDate(note.createdAt)}</time>
							</dd>
						</div>
						<div>
							<dt className="text-xs font-medium text-muted">更新日</dt>
							<dd className="mt-1 text-slate-600 dark:text-slate-300">
								<time dateTime={note.updatedAt}>{formatDate(note.updatedAt)}</time>
							</dd>
						</div>
					</dl>
				</header>

				<section className="panel mt-6 p-5 sm:p-8" aria-label="本文">
					<MarkdownContent content={note.content} />
				</section>

				{note.memo && (
					<aside className="mt-6 rounded-2xl border border-amber-200 bg-amber-50 p-6 sm:p-7 dark:border-amber-800 dark:bg-amber-950/50" aria-labelledby="memo-heading">
						<h2 id="memo-heading" className="text-sm font-bold text-amber-950 dark:text-amber-100">
							メモ
						</h2>
						<p className="mt-2 text-sm leading-7 text-amber-900 dark:text-amber-200">{note.memo}</p>
					</aside>
				)}
			</article>

			{relatedNotes.length > 0 && (
				<section className="mb-6" aria-labelledby="related-notes-heading">
					<h2 id="related-notes-heading" className="mb-4 text-xl font-bold sm:text-2xl">
						関連記事
					</h2>
					<div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))] gap-3 sm:gap-4">
						{relatedNotes.map((relatedNote) => (
							<NoteCard key={relatedNote.id} note={relatedNote} />
						))}
					</div>
				</section>
			)}

			<NotesBackLink />
		</main>
	);
}
