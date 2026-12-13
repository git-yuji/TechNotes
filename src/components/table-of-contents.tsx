import type { MarkdownHeading } from "@/lib/markdown-headings";

type TableOfContentsProps = {
	headings: MarkdownHeading[];
};

export function TableOfContents({ headings }: TableOfContentsProps) {
	if (headings.length === 0) {
		return null;
	}

	return (
		<nav
			className="rounded-xl border border-line bg-background p-5 sm:p-6"
			aria-labelledby="note-table-of-contents-heading"
		>
			<p id="note-table-of-contents-heading" className="text-sm font-bold text-slate-900 dark:text-slate-100">
				目次
			</p>
			<ul className="mt-3 space-y-1.5 text-sm leading-6">
				{headings.map((heading) => (
					<li
						key={heading.id}
						className={heading.level === 3 ? "ml-5 border-l border-line pl-3" : undefined}
					>
						<a
							href={`#${heading.id}`}
							className="inline-block rounded text-accent underline-offset-4 hover:underline"
						>
							{heading.text}
						</a>
					</li>
				))}
			</ul>
		</nav>
	);
}
