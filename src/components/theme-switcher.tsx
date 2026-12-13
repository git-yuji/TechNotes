"use client";

import { useSyncExternalStore } from "react";
import { useTheme } from "next-themes";

const subscribe = () => () => {};

export function ThemeSwitcher() {
	const { theme, setTheme } = useTheme();
	const mounted = useSyncExternalStore(subscribe, () => true, () => false);

	return (
		<label className="relative flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-full border border-line bg-surface text-muted focus-within:ring-2 focus-within:ring-accent sm:px-4">
			<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" className="size-[18px] dark:hidden">
				<circle cx="12" cy="12" r="4" />
				<path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5" />
			</svg>
			<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" className="hidden size-[18px] dark:block">
				<path d="M21 13A9 9 0 1 1 11 3a8 8 0 0 0 10 10Z" />
			</svg>
			<select
				aria-label="配色テーマ"
				value={mounted ? theme : "system"}
				disabled={!mounted}
				onChange={(event) => setTheme(event.target.value)}
				className="cursor-pointer bg-surface text-xs outline-none max-sm:absolute max-sm:inset-0 max-sm:size-full max-sm:opacity-0"
			>
				<option value="system">システム</option>
				<option value="light">ライト</option>
				<option value="dark">ダーク</option>
			</select>
		</label>
	);
}
