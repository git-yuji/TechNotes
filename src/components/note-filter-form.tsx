import { categories, type Category } from "@/data/categories";

type NoteFilterFormProps = {
	keyword: string;
	category: Category | undefined;
	tag: string;
	availableTags: string[];
};

export function NoteFilterForm({
	keyword,
	category,
	tag,
	availableTags,
}: NoteFilterFormProps) {
	return (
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
	);
}
