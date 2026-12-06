# 現在のタスク台帳

2026-12-29 確認。upstream と fork の main は `e69f5ff3ac3c`。ngclient の公開中の自分の PR は 2 件、Open Issue は 0 件。

2 本の実装ブランチは main `e69f5ff3ac3c` の上の 1 コミット。**検証済み**（Windows）: 全体テスト（`file-tree.row-limit.spec.ts` だけ高負荷で時間切れになり、単独の再実行で合格）、`build:prod`、書式、`check:locales`、`test:locales`、`test:build`。

## レビュー待ち

### NGT-145 インポート時の既存ローカル DB の維持

[PR #1033](https://github.com/duplicati/ngclient/pull/1033)（`feature/import-keep-database`、`7a93816954a4`）。本文に `Fixes duplicati/duplicati#2885` を記載。[本体 #8645](https://github.com/duplicati/duplicati/pull/8645) は 2026-12-28 にマージ済みで、ngax 側も含む。マージ後の本体サーバーにつないだ画面操作は**未検証**。

### NGT-147 依存関係の更新

[PR #1034](https://github.com/duplicati/ngclient/pull/1034)（`chore/update-dependencies`、`601e2d1a5085`）。Bun と TypeScript 以外を最新にし、ロックファイルを作り直した。main で書式検査に落ちていた 5 ファイルの整形も含む。`bun audit` は 50 件から 7 件に減少。**検証済み**（Windows）: 全体テスト 3,123 件、`build:prod`、書式、ロケール、ビルドスクリプト。ブラウザーテストは手元では未実行で、CI で確認する。

## 依存待ち

### NGT-148 Bun 1.5.0 への更新

NGT-147 のマージ後に行う（利用者の指示で後回し）。`package.json`、`Dockerfile`、`README.md` のバージョンを変える。`bun fmt` への移行は保留: 1.4.5 で試すと、oxfmt で問題のない 22 ファイルの結果が変わる。`.oxfmtrc.json` の `associations` が効いていないとみられる。[oven-sh/bun#51263](https://github.com/oven-sh/bun/issues/51263)、[#51193](https://github.com/oven-sh/bun/issues/51193) の修正後に再検証する。`scripts/generate-locales.ts` は oxfmt の API を直接使う。

### NGT-149 「ようこそ画面を表示済み」がサーバーに保存されない

[PR #1035](https://github.com/duplicati/ngclient/pull/1035)（他の作者、2027-01-01 に承認）のマージ後に着手する。同じ箇所を変更しているため。コンソールに接続済みなどで、ようこそ画面を出さない場合、`layout.component.ts` の `serverSettingsEffect` が `setShownWelcomePage()` を `subscribe` せずに呼ぶので、PATCH が送られず手元の設定だけが変わる（一時テストで未送信を確認）。後でコンソール登録を削除すると、ようこそ画面が出る見込み（**未検証**）。修正時は PATCH の送信を確かめるテストを付ける。

### NGT-146 権限を絞ったログイン

`feature/restricted-login`（`1ce29cab5172`）。関連 Issue は duplicati/duplicati#2901。[本体 #8672](https://github.com/duplicati/duplicati/pull/8672) がマージされてから公開する（API がレビューで変わることがあるため）。制限付きログインでは「Storage destination」を出さない（テストあり）。

### NGT-123 ShipTooltip の暫定パッチ撤去

[ShipUI #31](https://github.com/shipuicom/core/pull/31) は 2026-11-30 にマージ済み。npm の latest はそれより前に公開された `@ship-ui/core@0.27.2`（2026-10-09）のまま。マージ済みの修正を含む配布版が出たら依存とロックファイルを更新し、暫定パッチを撤去する。クリーンインストール、再ホバー、ブラウザーとDockerでの本番ビルドを確認する。

## 方針と更新ルール

- TypeScript は Angular の対応範囲（22.3.4 は `>=6.0 <6.1`）に合わせ、6.0 系に留める。
- 整形は Oxfmt。Oxlint（NGT-132）は現時点では導入しない。[#981](https://github.com/duplicati/ngclient/pull/981)
- ID は固定とし、登録済み・見送りの ID は再利用しない。次の新規 ID は **NGT-150**。
- 着手前に既存 PR、fork のブランチ、外部依存を照合する。スタック後段の公開は前段のマージを待つ。
- Issue 全体を満たす PR に `Fixes` または `Closes` を付ける。追跡が終わった作業の詳細は台帳から外す。
