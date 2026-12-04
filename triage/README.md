# ngclient triage

[タスク台帳](tasks.md)に、公開中のPR、準備済みブランチ、次に着手できる候補、外部依存をまとめる。Issue・PRの状態はGitHubで確認する。

- 完了・見送りになった項目は台帳から外す。経緯や古い下書きが必要なら triage のコミット履歴を参照する。
- 検証の一次資料は `evidence/` に置く。通常の `rg` は `.ignore` でここを除外する。調べるときは `rg --no-ignore <検索語> triage/evidence/<対象フォルダー>` のように範囲を絞る。
- triage は作業記録用のブランチ。実装ブランチは最新の upstream main から作る。
