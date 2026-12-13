import Link from "next/link";
import { NoteCard } from "@/components/note-card";
import { categories, type Category } from "@/data/categories";
import { getAvailableTags, getNotes } from "@/lib/notes";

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
	const category = categories.includes(categoryParam as Category)
		? (categoryParam as Category)
		: undefined;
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
				<details className="group mb-[18px]" key={JSON.stringify([keyword, category, tag])}>
					<summary
						className="absolute top-0 right-0 flex h-11 w-22 cursor-pointer list-none items-center justify-evenly rounded-full border border-line bg-surface text-accent hover:border-accent/40 group-open:bg-accent group-open:text-background [&::-webkit-details-marker]:hidden"
						title="検索・絞り込み"
					>
						<span className="sr-only">ノートを検索・絞り込み</span>
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="size-5" aria-hidden="true">
							<circle cx="10.5" cy="10.5" r="7" />
							<path d="m21 21-5.5-5.5" />
						</svg>
						<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className="size-5" aria-hidden="true">
							<path d="M3 7h4m6 0h8M3 17h8m6 0h4" />
							<circle cx="10" cy="7" r="3" />
							<circle cx="14" cy="17" r="3" />
						</svg>
					</summary>

					<form
						method="get"
						className="panel mt-4 grid gap-4 p-5 md:grid-cols-[minmax(0,2fr)_minmax(0,1fr)_minmax(0,1fr)_auto] md:items-end"
						aria-label="ノートを検索・絞り込み"
					>
						<div>
							<label htmlFor="q" className="block text-sm font-bold text-slate-800 dark:text-slate-200">
								キーワード
							</label>
							<input
								id="q"
								name="q"
								type="search"
								defaultValue={keyword}
								maxLength={100}
								placeholder="タイトル、本文、メモを検索"
								className="search-field"
							/>
						</div>

						<div>
							<label htmlFor="category" className="block text-sm font-bold text-slate-800 dark:text-slate-200">
								カテゴリ
							</label>
							<select
								id="category"
								name="category"
								defaultValue={category ?? ""}
								className="search-field"
							>
								<option value="">すべて</option>
								{categories.map((item) => (
									<option key={item} value={item}>
										{item}
									</option>
								))}
							</select>
						</div>

						<div>
							<label htmlFor="tag" className="block text-sm font-bold text-slate-800 dark:text-slate-200">
								タグ
							</label>
							<select
								id="tag"
								name="tag"
								defaultValue={tag}
								className="search-field"
							>
								<option value="">すべて</option>
								{availableTags.map((item) => (
									<option key={item} value={item}>
										{item}
									</option>
								))}
							</select>
						</div>

						<button type="submit" className="primary">検索</button>
					</form>
				</details>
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
