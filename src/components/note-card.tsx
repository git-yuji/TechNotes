import Link from "next/link";
import type { Note } from "@/types/note";

export function NoteTags({ tags }: { tags: string[] }) {
	return (
		<ul className="flex flex-wrap gap-x-3" aria-label="タグ">
			{tags.map((tag) => (
				<li key={tag}>
					<Link href={{ pathname: "/", query: { tag } }} className="tag">
						#{tag}
					</Link>
				</li>
			))}
		</ul>
	);
}

export function NoteCard({ note }: { note: Note }) {
	return (
		<article className="panel note-card group">
			<div className="flex flex-wrap items-center gap-x-4 gap-y-2">
				<time dateTime={note.updatedAt} className="flex items-center gap-2 text-[0.8125rem] text-muted tabular-nums">
					<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" className="size-4">
						<rect x="3" y="5" width="18" height="16" rx="3" />
						<path d="M7 3v4m10-4v4M3 10h18" />
					</svg>
					<span className="sr-only">更新日</span>
					{note.updatedAt.replaceAll("-", ".")}
				</time>
				<Link href={{ pathname: "/", query: { category: note.category } }} className="category">
					{note.category}
				</Link>
			</div>
			<h3 className="text-lg leading-relaxed font-bold sm:text-xl">{note.title}</h3>
			<div className="mt-auto flex items-end justify-between gap-3">
				<NoteTags tags={note.tags} />
				<Link
					href={`/notes/${note.id}`}
					aria-label={`${note.title}を読む`}
					className="flex shrink-0 items-center gap-2 py-1 text-sm font-bold text-accent after:absolute after:inset-0 after:rounded-[inherit]"
				>
					読む
					<svg aria-hidden="true" className="size-5 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
						<path d="M3 12h17m-6-6 6 6-6 6" />
					</svg>
				</Link>
			</div>
		</article>
	);
}
