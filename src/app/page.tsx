import Link from "next/link";
import { NoteCard } from "@/components/note-card";
import { NoteFilterForm } from "@/components/note-filter-form";
import { getAvailableTags, getNotes, isCategory } from "@/lib/notes";

export const dynamic = "force-dynamic";

type HomeProps = {
	searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function getSearchParam(value: string | string[] | undefined) {
	return typeof value === "string" ? value.trim() : "";
}

export default async function Home({ searchParams }: HomeProps) {
	const params = await searchParams;
	const keyword = getSearchParam(params.q).slice(0, 100);
	const categoryParam = getSearchParam(params.category);
	const category = isCategory(categoryParam) ? categoryParam : undefined;
	const tag = getSearchParam(params.tag);
	const availableTags = await getAvailableTags();
	const notes = await getNotes({
		keyword: keyword || undefined,
		category,
		tag: tag || undefined,
	});
	const hasFilters = Boolean(keyword || category || tag);

	return (
		<main className="pb-16">
			<div className="hero relative isolate px-5 pt-9 pb-10 text-center sm:pt-12 sm:pb-16">
				<h1 className="text-[clamp(2.6rem,6.3vw,4.75rem)] leading-[1.2] font-bold tracking-[-0.04em]">Tech Notes</h1>
				<p className="mx-auto mt-4 max-w-2xl text-sm leading-7 tracking-[0.05em] text-balance text-muted sm:text-base">
					AI開発ツールやWeb技術について、<span className="block sm:inline">調べたことや試したことをまとめています。</span>
				</p>
			</div>

			<section className="shell relative" aria-labelledby="notes-heading">
				<div className="flex min-h-11 items-center gap-3 pr-24">
					<h2 id="notes-heading" className="text-xl font-bold sm:text-2xl">ノート一覧</h2>
					<p className="text-sm text-muted" aria-live="polite">{notes.length}件</p>
				</div>
				<NoteFilterForm
					keyword={keyword}
					category={category}
					tag={tag}
					availableTags={availableTags}
				/>
				{hasFilters && (
					<div className="mb-5 flex flex-wrap items-center gap-3 text-sm text-muted wrap-anywhere">
						<span>絞り込み中　{[keyword, category, tag && `#${tag}`].filter(Boolean).join(" / ")}</span>
						<Link href="/" className="py-1 text-accent underline underline-offset-4">条件を解除</Link>
					</div>
				)}

				{notes.length > 0 ? (
					<div className="grid gap-3 min-[701px]:grid-cols-2 min-[701px]:gap-[18px]">
						{notes.map((note) => (
							<NoteCard key={note.id} note={note} />
						))}
					</div>
				) : (
					<div className="panel px-6 py-14 text-center">
						<h3 className="text-lg font-bold">
							{hasFilters ? "条件に一致するノートがありません" : "ノートはまだありません"}
						</h3>
						<p className="mt-2 text-sm text-muted">
							{hasFilters
								? "検索条件を変更するか、条件を解除してもう一度お試しください。"
								: "最初の技術ノートを作成して、知識を記録しましょう。"}
						</p>
						{!hasFilters && (
							<a
								href="https://github.com/git-yuji/TechNotes/tree/main/content/notes"
								target="_blank"
								rel="noreferrer"
								className="primary mt-6"
							>
								GitHubでノートを追加する
							</a>
						)}
					</div>
				)}
			</section>
		</main>
	);
}
