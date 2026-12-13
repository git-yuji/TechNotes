import type { Metadata } from "next";
import { ThemeSwitcher } from "@/components/theme-switcher";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

export const metadata: Metadata = {
	metadataBase: new URL("https://notes.yuyu-web.com"),
	title: "Tech Notes",
	description: "学習内容や設定手順、トラブル対応を蓄積する技術ナレッジ管理アプリ",
	alternates: {
		canonical: "/",
	},
};

export default function RootLayout({
	children,
}: Readonly<{
	children: React.ReactNode;
}>) {
	return (
		<html lang="ja" suppressHydrationWarning>
			<head>
				<link rel="icon" href="/favicon.svg" type="image/svg+xml"></link>
			</head>
			<body className="antialiased">
				<ThemeProvider>
					<header className="shell relative z-10 grid place-items-center pt-5 sm:pt-8">
						<a href="https://yuyu-web.com/" className="grid min-h-11 place-items-center text-[0.82rem] font-[750] tracking-[0.24em]">
							YUYU WEB
						</a>
						<div className="absolute right-0 bottom-0">
							<ThemeSwitcher />
						</div>
					</header>
					{children}
				</ThemeProvider>
			</body>
		</html>
	);
}
