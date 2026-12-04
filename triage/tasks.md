# 現在のタスク台帳

状態照合 **2026-12-04**。GitHubをIssue・PR状態の正本、このファイルを着手判断の正本とする。

## 現在地

- 確認した upstream/fork main は `b4fb2f7b00c9c45966b0e39c6081b3fe1cd48375`。
- 公開中は [#960](https://github.com/duplicati/ngclient/pull/960)（復元時に既存ファイルを保持）と [#961](https://github.com/duplicati/ngclient/pull/961)〜[#964](https://github.com/duplicati/ngclient/pull/964)（復元テスト）。#960 の本体依存 [#8101](https://github.com/duplicati/duplicati/pull/8101) はマージ済み。
- 統合ログ `codex/combined-backup-log` はrebase済み、ローカルのみ。本体の統合ログPRがマージされてから公開する。
- マージ済み11 PRの画像25枚をGitHub添付に移行し、画像専用6ブランチを削除済み。`codex/pr-eight-evidence` も2026-12-05にローカルとoriginから削除済み。古いPR本文の検証記録・CIログへのリンクは将来開けなくなる可能性がある。

## Open Issue

| Issue | 次の一手 |
| --- | --- |
| [#497](https://github.com/duplicati/ngclient/issues/497) | [NGT-007](#ngt-007-signal-forms)。メールレポートの入力欄を移行し、完了判定する |
| [#126](https://github.com/duplicati/ngclient/issues/126) | [NGT-055](#本体側の対応とngclientの再開条件)。本体の検証契約が先 |

#273、#409、#460、#462 はそれぞれ #841、#854、#839、#840 でクローズ済み。


## 次の調査・実装順

NGT-117/116/121/118/119/122は実装済みで重ねて着手しない。NGT-123はNGT-052の準備済みブランチを参照する。Signal Formsの作業は[NGT-007の実装順](#ngt-007-signal-forms)を参照する。

| 優先     | ID             | 状態                | 範囲・完了条件                                                                                                                                                                                                                                                                                             |
| -------- | -------------- | ------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 修正1    | NGT-117        | MERGED / #779       | ID単位の詳細ロード、読込み/失敗中の削除抑止、Retry、古いroute確認抑止。単体15件（新規3件赤→緑）、既存E2E5件、実削除E2E2件・型・本番ビルド成功。                                                                                                                                                            |
| 修正2    | NGT-116        | MERGED / #780       | 生MarkdownをparseしAngularのHTMLサニタイズを維持。新規1件赤→単体7件緑、通知からのE2E1件・実サーバー1件、本番ビルド成功。                                                                                                                                                                                   |
| 後続1    | NGT-118 / #273 | MERGED / #779へ同梱 | 実サーバーで作成/実行後のジョブをcold routeからUI削除。取消で不変、DB保持/削除2ケース、宛先SHA256保持。ngclientだけで完結し本体待ちなし。                                                                                                                                                                  |
| 後続2    | NGT-119 / #497 | MERGED / #782       | after-actionを公式form/FormFieldへ移行。既存8件維持、実UI選択/取消確認、本番ビルド成功。selected Setは通常状態のまま。                                                                                                                                                                                     |
| 評価     | NGT-005        | READY               | Aria/CDK適合評価。ツリーのARIA・選択・キーボード契約を照合し、導入で解決できる観測課題を確認。一括置換を目的にしない。先行PRはマージ済み。                                                                                                                                                                 |
| 後続 | NGT-081 / #273 | MERGED / #841 | Vitest と Playwright は導入済み。固定版 Duplicati の配布物を SHA-256 で検証し、手動 CI で既存の実サーバーE2E（バックアップ作成・実行・復元・ジョブ削除）を隔離実行する。失敗時は診断を保存し、Windowsの主要8件とLinuxの[手動CI](https://github.com/JamBalaya56562/ngclient/actions/runs/44967667072)は成功。[#841](https://github.com/duplicati/ngclient/pull/841) に `Closes #273` を記載。追加のE2Eは個別に扱う。 |

追加の独立候補（今回登録、未実装）:

| 優先  | ID                   | 状態          | 範囲・完了条件                                                                                                                                                                                       |
| ----- | -------------------- | ------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 修正3 | NGT-121 / #409の一部 | MERGED / #781 | aria-labelとShipTooltip、Tab/Enter/Cancel。新規E2E赤→緑、関連単体33件、実サーバー確認。CIで共有Tooltipの再表示条件を踏んだためテストsetupを分離し30回成功。共有ライブラリの再表示問題自体はNGT-123。 |
| 後続3 | NGT-122 / #497の一部 | MERGED / #783 | PFX passwordだけSignal Forms化。既存15件維持、実APIで拒否後の入力保持を確認。本番ビルド/型成功。ファイル選択は通常状態。                                                                             |

READYは既知の外部ブロッカーなしであり、実装済み/動作検証済みの意味ではない。着手前にopen PRと準備済み差分を再確認する。

## 検証済みの過去PR（2026-11-19）

| PR                                                     | ID           | ブランチ / 現在SHA                                                                |
| ------------------------------------------------------ | ------------ | --------------------------------------------------------------------------------- |
| [#779](https://github.com/duplicati/ngclient/pull/779) | NGT-117・118 | codex/load-delete-backup-by-id / 6d96a5dcb6291c77977537f94bb007abd2a4b585         |
| [#780](https://github.com/duplicati/ngclient/pull/780) | NGT-116      | codex/changelog-plain-markdown / 2d0ea42e14f1e6d9c7286324a3ce3f92162318e8         |
| [#781](https://github.com/duplicati/ngclient/pull/781) | NGT-121      | codex/name-throttle-control / ce3c547c7082b775eca5c9ea55c93b28334ed732            |
| [#782](https://github.com/duplicati/ngclient/pull/782) | NGT-119      | codex/start-all-signal-form / fbc7c971127d2d94b23423c5645ebbe421366197            |
| [#783](https://github.com/duplicati/ngclient/pull/783) | NGT-122      | codex/certificate-password-signal-form / 3ad12474c0f4d750caff77ec5e64ee81636de828 |



### NGT-052 Home UI

[#409](https://github.com/duplicati/ngclient/issues/409) は [#854](https://github.com/duplicati/ngclient/pull/854) のマージでクローズ済み。実サーバー検証は隔離した Windows の Duplicati 2.4.1.101 と各ブランチの本番UIで実施。基点は `c96f502e2adbacbc036e56bd559de11c60904c23`。

| 要望 | 状態と変更 | 検証済み |
| --- | --- | --- |
| Home に現在のファイルを表示 | [#842](https://github.com/duplicati/ngclient/pull/842) MERGED。 `codex/home-current-file-progress` (`cc897d06`) | 実行中にファイル名とそのファイルのサイズを表示。回帰5件が赤→緑、関連単体72件、本番ビルド。 |
| 警告とエラーを見分ける | `codex/notification-severity-contrast` (`bbacf111`) | 実通知でライト・ダークを計測。本文のコントラスト比はライト警告1.98→17.69、エラー3.22→16.66。ダーク警告16.30、エラー19.34（修正後）。関連E2E 11件、本番ビルド。 |
| 直近・過去の実行結果と失敗詳細へ移動 | `codex/job-log-keyboard-expansion` (`db5ce39c`) | 通知の Show Log と、通知削除後の Home → More actions → Log を確認。過去の成功2件と最新の失敗、Enter による失敗詳細（exit code 5）を確認。関連単体74件、E2E 2件、本番ビルド。 |
| 進捗バーと操作位置 | `codex/stabilize-backup-progress-bar` (`41a3d1e0`) | 幅360 px。実バックアップで開始・スキャン・転送待ち・検証・完了を観測。メニュー位置固定、不明な進捗は不定表示、転送待ち90%、完了100%。関連単体72件、E2E 4件、本番ビルド。 |
| アイコンの意味とキーボード操作 | [#781](https://github.com/duplicati/ngclient/pull/781) マージ済み。 `codex/service-hub-icon-labels` (`98a67578`) | Home の Edit・More actions と上部の速度制限を実画面で確認。Alerts・Notifications の名前、ホバー説明、開閉状態、閉じた後のフォーカス復帰を追加。関連E2E 12件、本番ビルド。 |
| ツールチップの再ホバー（NGT-123） | [#847](https://github.com/duplicati/ngclient/pull/847) マージ済み / **WAITING** | ShipTooltip の暫定 Bun パッチ。実サーバーで60 ms再ホバーを確認。回帰の赤→緑、関連E2E 12件、本番ビルド、Docker本番ビルド。根本修正は [ShipUI #30](https://github.com/shipuicom/core/issues/30)。[修正版公開後の手順](#ngt-123-shipui)を参照。 |
| Home のメニュー・余白 | `codex/home-visible-job-actions` (`f5353229`) | 1280 px・360 pxの一覧と詳細で操作列を実測。横スクロールせず More actions が見え、Enter で Log に到達。関連単体32件、E2E 8件、本番ビルド。 |

公開順と検証の記録。

#842 はマージ済み。先行5件を `1e99f48f` から下記の順で公開した。仮統合では `backup-progress.component.spec.ts` の同じ挿入位置で #842 と進捗バー修正のテストが競合した。両テストを残して解消すると単体73件、関連Playwright 27件、本番ビルドが成功した。公開した進捗バーPRでも両テストを保持した。

1. [#844](https://github.com/duplicati/ngclient/pull/844) `codex/stabilize-backup-progress-bar`（進捗バーと操作位置）、`Refs #409`
2. [#845](https://github.com/duplicati/ngclient/pull/845) `codex/job-log-keyboard-expansion`（ログのキーボード操作）、`Refs #409`
3. [#846](https://github.com/duplicati/ngclient/pull/846) `codex/notification-severity-contrast`（警告・エラーの視認性）、`Refs #409`
4. [#847](https://github.com/duplicati/ngclient/pull/847) `codex/reopen-tooltip-during-cleanup`（ツールチップの再表示）、`Refs #409`
5. [#848](https://github.com/duplicati/ngclient/pull/848) `codex/service-hub-icon-labels`（通知アイコンの名前とフォーカス）、`Refs #409`
6. [#854](https://github.com/duplicati/ngclient/pull/854)（Home の操作列と余白）。マージ済み、#409クローズ。

<a id="ngt-123-shipui"></a>

### NGT-123 ShipTooltip の暫定パッチ撤去

- **WAITING / npm公開待ち**（2026-12-04）。[メンテナのコメント](https://github.com/duplicati/ngclient/pull/847#issuecomment-7132582330)を受け、根本修正は [ShipUI #30](https://github.com/shipuicom/core/issues/30) で追跡する。根本修正の PR は [ShipUI #31](https://github.com/shipuicom/core/pull/31)はマージ済み。npmの最新版は現行と同じ `0.27.2`。
- 着手条件は、修正を含む `@ship-ui/core` が npm に公開されていること。Issue のクローズや PR のマージだけでは着手せず、配布版に修正が入っていることを確認する。
- 公開後、最新 ngclient main から別ブランチで `@ship-ui/core` と `bun.lock` を更新する。`package.json` の該当 `patchedDependencies` エントリと `patches/@ship-ui%2Fcore@0.23.5.patch` を削除する。Dockerfile のパッチコピーは、他のパッチが利用していなければ削除する。
- `e2e/throttle-settings.spec.ts` の再ホバー回帰テストは残す。クリーンインストール、該当 Playwright テスト、本番ビルド、Docker 本番ビルドを通し、公開された修正版で再表示できることを確認してから ngclient 側のPRを作る。


月アイコンは実サーバーで検証済み。ホバーと読み上げ名はいずれも `Theme: Dark`。Enter・下矢印・Enter でダークからライトへ切り替わる。修正不要。ログ中心の画面構成やUI全体の配色に追加要望が出た場合は、具体化して別件で扱う。
- 削除checkboxの既存アクセシビリティ名はNGT-005の監査対象。今回の実削除E2Eは既存テストと同じ節見出しでスコープした。名前の修正を同じPRに混ぜていない。

## その他の調査・保留

- **NGT-129 `test/remote-log-download`**（6b8ce335、main `6542e0ba1` 直上、fork に push、PR 未）: Fixes duplicati/duplicati#3246（利用者の方針 11-28: 直っていても回帰テストが無ければテストを足して Issue を閉じる）。Download の 4 ページのうち、リモートログだけテストが無かった。`remote-log.component.spec.ts` に、サーバーが返したとおりの行を `duplicati-remote-log-backup-42-<時刻>.json` で保存することと、空なら押せないことを足した。検証済み（11-28、別ワークスペース `../ngclient-3246`、node_modules は ../ngclient へのジャンクション）: spec 17 件緑、保存を加工後の行に壊すと赤、prettier 済み。
- **#908 の本文**（11-28、利用者の指示）: `Refs` を `Fixes duplicati/duplicati#6607` にした（#6607 の残りの最後の部分。報告者は AES に移った）。

| ID             | 状態        | 次の判断                                                                                                                                                                                                                                |
| -------------- | ----------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| NGT-007 / #497 | READY | [残りの実装順・準備済みブランチ・完了条件](#ngt-007-signal-forms) |
| NGT-111        | INVESTIGATE | Nightly更新チャンネル。配布状況とサーバーの扱いの確認が先。今回は配布未調査。                                                                                                                                                           |
| NGT-112        | INVESTIGATE | 設定なしのコマンド画面。#761/#766先行待ちは解消済み。利用要件/API契約と現行Commandline差分の照合が先。                                                                                                                                  |
| NGT-008        | DEFERRED    | SSR・画像最適化等。導入根拠となる性能/UX課題は未観測。                                                                                                                                                                                  |

## 本体連携が完了した実装

**検証済み（2026-11-21）**。upstream `main` の祖先に下記4件のマージコミットがあり、対応ブランチはローカル・`origin` とも整理済み。

| ID / 本体Issue | ngclientのマージ済みPR | 範囲 |
| --- | --- | --- |
| NGT-085 / duplicati#2310 | [#803](https://github.com/duplicati/ngclient/pull/803) / `69b0f1d06797` | グローバル設定のインポート。本体 [#7907](https://github.com/duplicati/duplicati/pull/7907) に対応。 |
| NGT-086 / duplicati#2701 | [#788](https://github.com/duplicati/ngclient/pull/788) / `e3990eec3078` | 次のスケジュール実行をスキップ。本体 [#7911](https://github.com/duplicati/duplicati/pull/7911) に対応。 |
| NGT-125 / duplicati#3188 | [#805](https://github.com/duplicati/ngclient/pull/805) / `ac79f1e3b2b4` | Aboutから実行した更新確認の結果を表示。 |
| NGT-126 / duplicati#6221 | [#804](https://github.com/duplicati/ngclient/pull/804) / `9d2534b831a8` | 復元結果をブラウザーでダウンロード。 |

[過去の更新・検証記録](evidence/2026-11-19-global-import-and-maintenance/verification.md)は当時のSHAでの記録。今回はマージとブランチ状態を照合した。

## 本体側の対応とngclientの再開条件

検証済み（2026-11-21）。本体PR #7929・#7928のマージを確認。両実装コミットは本体の `master@upstream` に含まれる。#126は本体側の設計・対応が先。

| ID / Issue | 本体の状態とAPI契約 | ngclient側の作業 |
| --- | --- | --- |
| NGT-053 / [#460](https://github.com/duplicati/ngclient/issues/460) | [本体 #7929](https://github.com/duplicati/duplicati/pull/7929) マージ済み（`49723ef8f238`）。`copytotemp?destination=<UrlKey>` が副宛先を参照する一時ジョブを作る。 | [#839](https://github.com/duplicati/ngclient/pull/839) マージ済み・#460クローズ（`42f921e35cd8`）。隔離実サーバーで主2世代・副1世代、副の1世代のみ表示、復元内容一致を確認。Chromium 1件、全体2,692件、本番ビルド成功。 |
| NGT-054 / [#462](https://github.com/duplicati/ngclient/issues/462) | [本体 #7928](https://github.com/duplicati/duplicati/pull/7928) マージ済み（`53074e541edd`）。`DELETE /api/v1/backup/{id}` の `remote-destinations` で `primary` または副宛先の `UrlKey` を指定できる。 | [#840](https://github.com/duplicati/ngclient/pull/840) マージ済み、#462クローズ。 |
| NGT-055 / [#126](https://github.com/duplicati/ngclient/issues/126) | Min・Max・Patternなどの共有検証スキーマを設計する。以前のsysteminfo調査では216個の定義に `Validations` がなかった。 | スキーマ合意と本体対応後、OpenAPI生成型とUIへ反映し、既存の型検証との互換性を確認する。 |
| NGT-127 / duplicati#4671 | 本体 `feat/database-verify-phase`（`feb14ad92dad`、fork に push、PR 未作成）。バックアップ前のローカル DB の確認を新しい段階 `Backup_VerifyDatabase` にし、リモートの確認から `Backup_PreBackupVerify`。 | `feat/database-verify-phase`（`d43c09c6915c`、fork に push、PR 未作成）。`status-states.constant.ts` に「Verifying local database …」。spec 8 件緑、表示を外すと新しい 1 件が赤（検証済み 2026-11-22）。本体 PR の後に出す。 |
| NGT-128 / duplicati#5932 | 本体側の変更なし。設定を取り込んだ新しいマシンで「復元」すると、ローカル DB が無いので「Missing Local Database」が出て DB の画面へ送られるだけだった（実サーバーで再現、検証済み 2026-11-23）。kenkendk が 11-22 に「作り直すか DB なしで続けるかを聞く UI の課題」と返答。 | `feat/restore-missing-database`（`7ec957dd7c8c`、fork に push、PR 未作成）。ダイアログに「Recreate database」（repair → タスク完了を待って一覧）と「Restore without database」（copytotemp → 一時バックアップで復元）を追加、Cancel は従来どおり DB の画面。restore-flow の spec 191 件緑、旧ダイアログに戻すと新しい 4 件が赤。実画面で両方とも完了まで確認（検証済み 2026-11-23）。PR は保留中の本体 PR が出てから。 |

### NGT-130 復元ツリーの Versions の互換性

- **対応マージ済み（2026-12-04 確認）**。[ngclient #938](https://github.com/duplicati/ngclient/pull/938) はマージ済み。[メンテナの指摘](https://github.com/duplicati/ngclient/pull/938#issuecomment-7314652941) のとおり、旧系列の stable が新しい ngclient を同梱しても、[本体 #8073](https://github.com/duplicati/duplicati/pull/8073) がバックポートされていない場合は、ファイルサイズと世代の対応が崩れる。
- **実装**。[Duplicati 本体 #8116](https://github.com/duplicati/duplicati/pull/8116) のマージを確認し、[ngclient #955](https://github.com/duplicati/ngclient/pull/955) はマージ済み。`GET /api/v1/systeminfo` の `APIExtensions` に `v1:backup:file-versions` がある場合だけ「Versions」を表示する。フラグのバックポートには #8073 も必要。
- **検証済み**。関連単体81件、本番ビルド、Chromium 9件が成功。フラグありでは世代・サイズを表示し選択できる。フラグなしでは操作が表示されず、`all-versions=true` の一覧リクエストも送られない。

## NGT-007 Signal Forms

**READY / #497 OPEN**。2026-12-04、upstream main `b4fb2f7b00c9` のテンプレート・ルート・呼び出し元と公開PRを照合した。

### 次の実装と完了条件

- **確認済みの未移行箇所はメールレポート設定ダイアログ**。`backup/options/options-list/email-reports-dialog/email-reports-dialog.component.html` の宛先、差出人、URL、ユーザー名、パスワード、操作、件名、本文、形式、テンプレートの10欄で `ngModel` を使用する。`openEmailReportsDialog()` から現行画面で開く。
- 最新mainから独立して移行し、既存設定の表示、編集後に生成される詳細オプション、取消、保存・再読込を確認する。対象spec、全体テスト、本番ビルドを通す。
- 旧スケジュールと旧フィルターにも `ngModel` がある。現行画面は `schedule-v2` と `NewFilterComponent` を使用する。旧コードの整理は別件。Remote volume size の旧バインディングはコメント内にある。
- 最後に現行画面の `ngModel`、`formControlName`、共通入力への接続を再確認する。部分移行は `Refs #497`、残りの実入力の移行を完了するPRには **`Fixes #497`** を付ける。

### ブランチと公開判断

Signal Forms名義で残るのは復元テストの5本。公開中の4件は移行済みの入力欄のテストを補強する。既存の値や画面状態を包み直すだけになった35本は、2026-12-04にローカルとoriginから削除した。

| 分類 | 本数 | 状態 |
| --- | ---: | --- |
| 復元のテスト | 4 | [#961](https://github.com/duplicati/ngclient/pull/961) クラウド、[#962](https://github.com/duplicati/ngclient/pull/962) ディスクイメージ出力、[#963](https://github.com/duplicati/ngclient/pull/963) PostgreSQL、[#964](https://github.com/duplicati/ngclient/pull/964) 復元先パス |
| イメージの上書き・事前割り当て | 1 | `codex/signal-form-restore-image-options`、`5c202c66ebae`、push済み。#962 と同じテスト箇所を変更するためマージ待ち |

Homeの表示選択の保持と宛先URLの送信は、固有のテストだけを切り出して [#965](https://github.com/duplicati/ngclient/pull/965) と [#966](https://github.com/duplicati/ngclient/pull/966) で公開済み。

復元5本の検証用チェックアウトで、関連単体100件、本番ビルド、Chromium復元E2E 10件、隔離実サーバーE2E 7件が成功。初回のVitestワーカー起動タイムアウトは1ワーカーでの再実行で解消した。

メンテナの方針に沿って、開閉・フォーカス・ページ送りなどは通常のSignalで扱う。値を包み直すだけの変更は再提出しない。[#921](https://github.com/duplicati/ngclient/pull/921#issuecomment-7289550642)、[#924](https://github.com/duplicati/ngclient/pull/924#issuecomment-7289561349)、[#925](https://github.com/duplicati/ngclient/pull/925#issuecomment-7289588122)、[#926](https://github.com/duplicati/ngclient/pull/926#issuecomment-7289622719)


## 完了・履歴の入口

- #758〜776の完了状態と固定IDは[completed.md](completed.md)へ。候補表にマージ済みPRの待ち事項を残さない。
- NGT-115の本体[#7886](https://github.com/duplicati/duplicati/pull/7886)はMERGED。旧UIテーマ保持をngclientで重ねて実装しない。
- 本体[#7896](https://github.com/duplicati/duplicati/pull/7896)もMERGED。#766との組み合わせの動作は今回は未検証。
- 過去の検証・移管18件・公開PRの試験と制限は[検証索引](verification.md)から辿る。一次証拠は保持する。

## 運用

- IDは固定・再利用しない。次の新規IDは**NGT-131**。
- 状態: READY / INVESTIGATE / PR_OPEN / MERGED / BLOCKED / WAITING / DEFERRED。着手時はACTIVE・担当・日付・ブックマークを記録。
- 最新mainから独立して実装し、triageを実装の親にしない。stack後段は前段merge後に公開。画像固定参照4本と別workspaceを維持。
- 主張は検証済み／ドキュメント根拠／推測に分け、未確認は未検証と明記。過去の試験を現在SHAで再実行したと書かない。
- PR/公開コメントは依頼時のみ。whole-Issueを満たす場合だけFixes/Closes、部分対応はRefsと残件。単一Playwright設定を維持。
- 現在地を置き換え、経過を末尾に積み重ねない。完了はcompleted.md、詳細はevidenceへ移す。

公開前の指定テスト・Fixes・実サーバー未検証の引継ぎは[今回の記録](evidence/2026-11-19-global-import-and-maintenance/verification.md)参照。NGT-085は旧export時checkboxからimport時ignore/merge/applyへ更新済みで、旧実装を再実装しない。
