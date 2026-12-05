---
title: ChatGPT PlusでDotsが使えるようになったので、GitHubのPR確認を任せてみた
category: 学習
tags: ["ChatGPT", "Dots", "AIエージェント", "GitHub", "Pull Request"]
createdAt: 2026-12-05
updatedAt: 2026-12-05
memo: ChatGPT PlusでDotsを使い、個人開発のPR確認から本番反映の確認まで試した記録。
---

# ChatGPT PlusでDotsが使えるようになったので、GitHubのPR確認を任せてみた

2026年12月2日、OpenAIがChatGPT Plusへの「Dots」の提供を発表しました。少し前まで自分のアカウントでは見つけられなかったのですが、Plusのまま使えるようになったので、個人開発で試してみました。対象は対応地域の18歳以上のPlusユーザーで、順次提供されています。[OpenAIの発表](https://openai.com/ja-JP/index/bringing-dots-to-more-people-in-chatgpt/)・[公式ヘルプ](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)

## Dotsは普通のChatGPTと何が違う？

Dotsは、ChatGPTの中で継続した作業を任せられるアシスタントです。質問に答えるだけでなく、接続したアプリを使って調べたり、会話を閉じたあとも作業を進めたりできます。定期的な確認も頼めて、進捗や結果はActivityから見られます。[Dotsの使い方](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)

## GitHubをつないで、何を任せたか

最初に「個人開発のリポジトリで、今見るべきIssueとPRを教えて」と頼みました。開いているPR（プルリクエスト）を並べるだけでなく、CI（自動テストやビルド）の結果や、最新の `main` に追いついているかまで見て、優先順位を整理してくれました。

ある依存関係の更新では、ビルドは通るのにプレビューでページを開くとHTTP 500になる問題がありました。原因の調査から修正PRの作成まで頼み、CIが通ったのを見てから、私がマージを承認しました。本番反映後には、エラーになっていたページが表示されるところまで確認できました。

一方で、別のPRはGitHub Actionsが成功していても、Cloudflare側のデプロイに失敗していました。**「CIが緑」と「公開できる」は別**なので、そのPRはマージを見送りました。

## PlusでDotsを開くには

PCなら、Plusを契約しているアカウントの個人用ワークスペースで [chatgpt.com/dots](https://chatgpt.com/dots) を開きます。スマホでは、最新版のChatGPTアプリで「Dot」タブ、またはサイドバーの「Dots」を探します。スマホのブラウザは非対応です。Dots自体はPlusに含まれますが、利用上限があり、Dotsが始めたCodexやChatGPT Workの作業は、それぞれの利用枠にカウントされます。[公式ヘルプ](https://help.openai.com/en/articles/20001530-getting-started-with-your-dot)

個人開発で最初に試すなら、変更は任せず、まずはこんな頼み方がよさそうです。

> 開いているPRを、今見たほうがいい順に並べて。CIとプレビューの状態も確認して、マージはしないで。

自分にとって便利だったのは、マージを自動化できることより、**マージしていいか判断するための確認を任せられたこと**です。GitHub ActionsとCloudflareを行き来して状況を追う手間が減り、最後の判断は自分に残せました。
