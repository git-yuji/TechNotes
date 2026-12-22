import Link from "next/link";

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
