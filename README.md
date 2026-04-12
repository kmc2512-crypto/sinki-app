# Climate Card Battle

現在地の気温・湿度・土地タイプからカードを生成し、5枚デッキでCPU対戦できる GitHub Pages 向けMVPです。

## 実装内容

- ニックネーム保存
- 手入力または Geolocation API による地点情報入力
- 気温・湿度・土地タイプを使ったカード生成
- 属性、レア度、ステータス、スキル、役割タグの自動決定
- localStorage へのカード、デッキ、戦績保存
- 5枚デッキ編成
- コスト、UR、SSR以上、土地タイプ、回復スキル、役割タグの制限チェック
- Easy / Normal / Hard のCPU対戦
- 属性相性、土地相性、防御、スキルを含むターン制バトル

## 使い方

`index.html` をブラウザで開くだけで動きます。GitHub Pages では、このリポジトリのルートを公開対象にしてください。

まずは「戦績」タブの「サンプルカード5枚追加」を押すと、すぐにデッキ編成とCPU対戦を確認できます。

## 保存データ

以下のキーで `localStorage` に保存します。

- `playerProfile`
- `playerCards`
- `playerDecks`
- `battleHistory`
- `settings`

## 今後の拡張候補

- 天気APIによる気温・湿度の自動取得
- 逆ジオコーディングAPIによる地点名・土地タイプ推定
- スキルデータベースの100種化
- 友達対戦、QRコード、WebRTC接続
- バトル演出と結果画面の強化
