type PageLoadingProps = {
	label?: string;
};

export function PageLoading({ label = "ノートを読み込んでいます" }: PageLoadingProps) {
	return (
		<main className="min-h-screen" aria-busy="true" aria-live="polite">
			<div className="shell py-10 sm:py-14">
				<p className="sr-only">{label}</p>
				<div className="h-4 w-32 motion-safe:animate-pulse rounded bg-line" />
				<div className="mt-4 h-10 w-52 motion-safe:animate-pulse rounded-lg bg-slate-200 dark:bg-slate-700" />
				<div className="mt-8 grid gap-3 min-[701px]:grid-cols-2 min-[701px]:gap-[18px]">
					{Array.from({ length: 4 }, (_, index) => (
						<div
							key={index}
							className="h-52 motion-safe:animate-pulse panel p-6"
						>
							<div className="h-6 w-24 rounded-full bg-slate-100 dark:bg-slate-800" />
							<div className="mt-6 h-6 w-4/5 rounded bg-slate-200 dark:bg-slate-700" />
							<div className="mt-4 h-4 w-2/5 rounded bg-slate-100 dark:bg-slate-800" />
						</div>
					))}
				</div>
			</div>
		</main>
	);
}
