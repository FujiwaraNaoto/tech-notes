# tech-notes

[Astro](https://astro.build/) で作った技術ブログ。GitHub Pages で公開しています。

公開URL: https://fujiwaranaoto.github.io/tech-notes/

## 開発

```sh
npm install
npm run dev      # http://localhost:4321/tech-notes/
npm run build    # dist/ に静的ファイルを出力
npm run preview  # ビルド結果を確認
```

## 記事の書き方

`src/content/blog/` に Markdown ファイルを追加します。ファイル名が URL になります（`my-post.md` → `/blog/my-post/`）。

```md
---
title: '記事タイトル'
description: '記事の概要'
pubDate: 2026-12-05
updatedDate: 2026-12-10   # 任意
tags: ['astro', 'typescript']
draft: false              # true にすると本番ビルドから除外
---

本文...
```

## デプロイ

`main` ブランチに push すると GitHub Actions（`.github/workflows/deploy.yml`）でビルドされ、GitHub Pages に公開されます。

初回のみ、GitHub のリポジトリ設定で **Settings → Pages → Build and deployment → Source** を **GitHub Actions** に変更してください。

## 構成

```
src/
├── consts.ts            # サイト名・説明などの設定
├── content.config.ts    # 記事 frontmatter のスキーマ
├── content/blog/        # 記事 (Markdown)
├── components/          # ヘッダー・フッター等
├── layouts/             # ページレイアウト
├── pages/               # ルーティング (トップ / 記事 / タグ / About / RSS)
└── styles/global.css    # スタイル（ライト/ダーク対応）
```

ユーザーサイト（`<user>.github.io` リポジトリ）や独自ドメインで公開する場合は、`astro.config.mjs` の `base` を削除してください。
