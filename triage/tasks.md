# 現在のタスク台帳

2026-12-12 に GitHub と jj を照合した。ngclient の upstream main は `236010c00e8f`。公開中のPRは #1002・#1003・#1004 の3件。Open Issue は0件。

## 方針

- 整形は Oxfmt（[#981](https://github.com/duplicati/ngclient/pull/981)）。Oxlint（NGT-132）は現時点では導入しない。

## マージ済みの確認記録

### NGT-134 既存バックアップの宛先を接続文字列として保存

- [PR #996](https://github.com/duplicati/ngclient/pull/996) はマージ済み（マージコミット `452ebe3d89856dc89f4f03c6735b0a50bf1cde1a`）。検証した先端は [`8c982d38ea2d1ca248186357352d988b78b7e75d`](https://github.com/JamBalaya56562/ngclient/commit/8c982d38ea2d1ca248186357352d988b78b7e75d)。既存ジョブの伏せ字付きURLとともに `BackupId` を送る。Swaggerと生成型にもオプション項目を追加した。
- ngclient [#990](https://github.com/duplicati/ngclient/pull/990) と本体 [#8204](https://github.com/duplicati/duplicati/pull/8204)・[#8209](https://github.com/duplicati/duplicati/pull/8209) はマージ済み。
- 検証済み。整形は817ファイル、全体テストは230ファイル・2,845件、本番ビルドはすべて通過。ログは `tmp/connection-stack/rebased-unit.log` と `rebased-build.log`。
- 検証済み。隔離したWindows実サーバー（本体 `a3f5f7e7c22dfd7eeb94236a5b238660b3d9abc3` のDebugビルド）とChromiumで、伏せ字付きFTPの主宛先・追加宛先を保存した。両方HTTP 200で別々の接続文字列が作られ、再読込後も紐付けが保持された。別々の検証用ジョブで元の認証情報を再利用できた。Playwright 1件成功。ログは `tmp/connection-stack/rebased-live.log`。外部FTP接続は未検証。

## 公開中のPR

### NGT-138 バックアップ保持の容量上限

- [ngclient #1002](https://github.com/duplicati/ngclient/pull/1002) はレビュー待ち。本体 [#8267](https://github.com/duplicati/duplicati/pull/8267) はマージ済み。実装は [`codex/backup-retention-size`（`15dae51bf815`）](https://github.com/JamBalaya56562/ngclient/commit/15dae51bf815a57567803c943fadef868b80e835)。
- **検証済み。** 関連単体93件、本番ビルド、変更ファイルの整形が通過。既存の `5gb` の表示、20 GB と保持世代数の同時保存、解除時の省略、不正値の保存拒否を確認した。ログは `tmp/keep-size-unit-final.log` と `tmp/keep-size-build.log`。実サーバーでの世代削除は未検証。

### NGT-137 Source の Analyze sizes

- [ngclient #1003](https://github.com/duplicati/ngclient/pull/1003) はレビュー待ち。本体 [#8291](https://github.com/duplicati/duplicati/pull/8291) はマージ済み。実装は [`codex/analyze-source-sizes`（`84898de30d0c`）](https://github.com/JamBalaya56562/ngclient/commit/84898de30d0ce761520e036aab35cf49a36cf560)。
- **検証済み。** マージ後のWindows実サーバー（本体 `c235766b`）のSwaggerとAPI定義4スキーマが一致。大小文字を区別する設定で、旧フィルターが残す `.ETL` と小文字の `.etl` を新フィルターで両方除外できた。関連単体24件、Chromium E2E 5件、本番ビルドが通過。ログは `tmp/analyze-sizes/` の `merged-unit.log`、`merged-e2e.log`、`merged-build.log`、`merged-live.log`。
- **未検証。** キャンセルによるHTTP中断は単体で確認済み。サーバー側の走査停止とLinux・Docker上の実サーバー試験が残る。全体整形はmain由来のExport関連2ファイルで指摘あり。

### NGT-136 Runner の待機タスクを並べ替える

- [ngclient #1004](https://github.com/duplicati/ngclient/pull/1004) はレビュー待ち。本体 [#8266](https://github.com/duplicati/duplicati/pull/8266) はマージ済み。実装は [`codex/move-waiting-tasks`（`67a1348193f7`）](https://github.com/JamBalaya56562/ngclient/commit/67a1348193f7aee67820b40618798c6a999d5ec0)。
- **検証済み。** 本体 `c235766b` のSwaggerと生成したAPIクライアントがブランチの定義と一致。隔離実サーバーの一時停止中のキューで上へ・下へ移動し、再読込なしで表示順が更新された。実行中の行が移動対象外であることはモックE2Eで確認。関連単体15件、Chromium E2E 8件、本番ビルドが通過。ログは `tmp/move-waiting-live/` の `unit.log`、`e2e.log`、`build.log`、`live-paused.log`。

## 依存待ち

### NGT-123 ShipTooltip の暫定パッチ撤去

- [ShipUI #31](https://github.com/shipuicom/core/pull/31) はマージ済み。mainでは `@ship-ui/core@0.27.2` にパッチを適用している。npm の latest は2026-12-12の確認時点で `0.27.2`。修正を含む配布版が出たら依存とロックファイルを更新し、暫定パッチを撤去する。クリーンインストール、再ホバー、ブラウザーとDockerでの本番ビルドを確認する。

## PRの比較画像

- #972・#975・#976・#977・#978・#984 の本文に、比較画像12枚をGitHubの添付として移行し、表示を確認済み。参照用の `codex/pr-972-978-screenshots` と `codex/pr-984-screenshots` はローカルとoriginから削除済み。

## 更新ルール

- ID は固定とし、登録済み・見送りの ID は再利用しない。次の新規 ID は **NGT-139**。
- 着手前に既存 PR、fork のブランチ、外部依存を照合する。スタック後段の公開は前段のマージを待つ。
- Issue 全体を満たす PR に `Fixes` または `Closes` を付ける。追跡が終わった作業は台帳から外す。
