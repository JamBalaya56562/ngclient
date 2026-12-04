# 現在のタスク台帳

2026-12-05 に GitHub と jj で照合。upstream / fork の main はともに `f70899cbfdc51b3aacf912df664aa19cdcb5cf1b`。状態照合のみを実施し、既存実装のテストは再実行していない。

## 公開中のPR

| PR | ブランチ | 次の判断 |
| --- | --- | --- |
| [#972 統合バックアップログ](https://github.com/duplicati/ngclient/pull/972) | `codex/combined-backup-log` / `9695cd8a` | レビュー待ち。[本体 #8152](https://github.com/duplicati/duplicati/pull/8152) はマージ済み。 |
| [#973 VS Code の Bun 対応](https://github.com/duplicati/ngclient/pull/973) | `codex/vscode-bun-workflow` / `512f17e2` | レビュー待ち。Oxfmt 用の拡張機能設定はこのPRのマージ後に調整する。 |
| [#974 プロキシ検証用 Compose の更新](https://github.com/duplicati/ngclient/pull/974) | `codex/modernize-proxy-test-compose` / `2de8e8cf` | レビュー待ち。Oxfmt 移行では旧 Compose ファイルを整形対象から外している。 |

## 準備済み・依存待ち

| ID | 状態 | 対象と次の一手 |
| --- | --- | --- |
| NGT-055 / [#126](https://github.com/duplicati/ngclient/issues/126) | WAITING | Open Issue はこの1件。ローカルの `codex/validate-option-value-range` / `fa3786de` は未push。[本体 #8165](https://github.com/duplicati/duplicati/pull/8165) のマージ後、OpenAPI 型と `ValueRange` の入力検証を照合する。空値、片側のみの境界、範囲未提供の旧サーバーを確認し、実サーバーで `backup-test-percentage` の境界内・境界外の入力を検証する。 |
| NGT-123 | WAITING | ShipTooltip の暫定パッチ撤去。[ShipUI #31](https://github.com/shipuicom/core/pull/31) はマージ済み。npm の latest は現行と同じ `0.27.2`。修正を含む版が配布されたら依存と `bun.lock` を更新し、`patchedDependencies` と `patches/@ship-ui%2Fcore@0.27.2.patch` を整理する。クリーンインストール、再ホバーの Playwright 回帰、本番ビルド、Docker 本番ビルドを確認する。 |
| NGT-131 | PREPARED | Prettier → Oxfmt。origin の `codex/replace-prettier-with-oxfmt` / [`8a6ad257`](https://github.com/JamBalaya56562/ngclient/commit/8a6ad257e5070696ac0138f56403a128ad2c9ea9)。PR未作成。整形チェック798ファイル、全体テスト2,806件、本番ビルド、ロケール生成の一致を実装時に確認済み。VS Code 拡張機能の変更は #973 の後。#974 が先にマージされた場合は、旧 Compose ファイルの除外設定を見直す。 |

## 着手候補

| ID | 状態 | 最初に調べること |
| --- | --- | --- |
| NGT-132 | INVESTIGATE | Oxlint。Oxfmt と独立して TypeScript / JavaScript の既存コードに試行し、ルール、誤検知、CI への影響を確認する。Angular テンプレートは Angular のコンパイルで引き続き確認する。 |
| NGT-005 | INVESTIGATE | ファイルツリーのキーボード操作・選択・ARIA を実画面で確認し、Angular Aria / CDK で解消できる具体的な課題があれば範囲を決める。 |
| NGT-111 | INVESTIGATE | Nightly 更新チャンネルの配布状況とサーバー側の扱いを確認する。 |
| NGT-112 | INVESTIGATE | 保存済みジョブのない状態でコマンド画面を使う要件と現行 API の対応範囲を確認する。 |
| NGT-008 | DEFERRED | SSR・画像最適化は、現行の配信と画面で改善対象が観測されたときに評価する。 |

## 更新ルール

- ID は固定で再利用しない。次の新規IDは **NGT-133**。
- 着手前に GitHub の Open PR と jj の local / origin ブックマークを照合する。スタック後段の公開は前段のマージを待つ。
- 現在の状態と次の一手を更新する。解決・見送りの項目や古い検証一覧を追記しない。動作確認には対象SHAと観測結果を添える。
- Issue 全体を満たす PR にだけ `Fixes` / `Closes` を付ける。部分対応には対象範囲と残件を書く。
