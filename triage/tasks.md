# 現在のタスク台帳

2026-12-26 確認。upstream と fork の main は `392daa2198c8`。ngclient の公開中の自分の PR と Open Issue はともに 0 件。NGT-142（#1028）、NGT-143（#1029）、NGT-144（#1030）はマージ済み。

## 依存待ち

本体 fork の同名ブランチの PR が未作成。本体側がマージされてから公開する（API がレビューで変わることがあるため）。2 本とも main `392daa2198c8` の上の 1 コミット。**検証済み**（Windows）: 全体テスト（`file-tree.row-limit.spec.ts` は高負荷で時間切れになり、単独の再実行で合格）、`build:prod`、書式、`check:locales`、`test:locales`、`test:build`。

### NGT-145 インポート時の既存ローカル DB の維持

`feature/import-keep-database`（`8ddb297ec1d0`）。関連 Issue は duplicati/duplicati#2885。必要な API は `v1:backup:import-keep-database-path`。

### NGT-146 権限を絞ったログイン

`feature/restricted-login`（`462bd3c430be`）。関連 Issue は duplicati/duplicati#2901。NGT-144 に合わせ、制限付きログインでは「Storage destination」を出さない（テストあり）。

### NGT-123 ShipTooltip の暫定パッチ撤去

[ShipUI #31](https://github.com/shipuicom/core/pull/31) は 2026-11-30 にマージ済み。npm の latest はそれより前に公開された `@ship-ui/core@0.27.2`（2026-10-09）のまま。マージ済みの修正を含む配布版が出たら依存とロックファイルを更新し、暫定パッチを撤去する。クリーンインストール、再ホバー、ブラウザーとDockerでの本番ビルドを確認する。

## 方針と更新ルール

- 整形は Oxfmt。Oxlint（NGT-132）は現時点では導入しない。[#981](https://github.com/duplicati/ngclient/pull/981)
- ID は固定とし、登録済み・見送りの ID は再利用しない。次の新規 ID は **NGT-147**。
- 着手前に既存 PR、fork のブランチ、外部依存を照合する。スタック後段の公開は前段のマージを待つ。
- Issue 全体を満たす PR に `Fixes` または `Closes` を付ける。追跡が終わった作業の詳細は台帳から外す。
