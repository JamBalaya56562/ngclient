# 現在のタスク台帳

確認時の upstream main は `9a72af6f1506`。公開中のPRは2件、Open Issueは0件。

## 公開中のPR

- **NGT-139 ユーザーのホームを選択済みソースに名前で表示。** ソース表示とファイルツリーの関連テスト45件、本番ビルド、変更ファイルの整形が通過。LocalSystemまたはrootで動く実サーバーは未検証。[ngclient #1015](https://github.com/duplicati/ngclient/pull/1015) · [本体 #8385](https://github.com/duplicati/duplicati/pull/8385)
- **NGT-140 RAID 0宛先。** PR本文に、テストとローカル宛先を使った実サーバー検証の記録あり。[ngclient #1013](https://github.com/duplicati/ngclient/pull/1013) · [本体 #8388](https://github.com/duplicati/duplicati/pull/8388)

## 依存待ち

### NGT-123 ShipTooltip の暫定パッチ撤去

npm の latest は `@ship-ui/core@0.27.2`。マージ済みの修正を含む配布版が出たら依存とロックファイルを更新し、暫定パッチを撤去する。クリーンインストール、再ホバー、ブラウザーとDockerでの本番ビルドを確認する。[ShipUI #31](https://github.com/shipuicom/core/pull/31)

## 方針と更新ルール

- 整形は Oxfmt。Oxlint（NGT-132）は現時点では導入しない。[#981](https://github.com/duplicati/ngclient/pull/981)
- ID は固定とし、登録済み・見送りの ID は再利用しない。次の新規 ID は **NGT-141**。
- 着手前に既存 PR、fork のブランチ、外部依存を照合する。スタック後段の公開は前段のマージを待つ。
- Issue 全体を満たす PR に `Fixes` または `Closes` を付ける。追跡が終わった作業の詳細は台帳から外す。
