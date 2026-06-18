# 姫路中央自動車学院 多言語案内

姫路中央自動車学院の受付で使う、多言語案内Webアプリです。  
静的ファイルだけで動くため、GitHub Pagesに配置して公開できます。

## 公開用ファイル

GitHub Pagesでは、公開元フォルダの直下に `index.html` が必要です。  
この `driving-school-guide` フォルダの「中身」をGitHubリポジトリ直下にアップロードしてください。

```text
index.html
admin.html
guide-data.json
guide-data-fallback.js
app.js
admin.js
styles.css
.nojekyll
assets/
  himeji-chuo-logo.png
  logo.svg
README.md
```

`driving-school-guide` フォルダそのものをアップロードすると、`index.html` がリポジトリ直下に置かれず、GitHub Pagesで表示されないことがあります。

## できること

- 姫路中央自動車学院専用ロゴの表示
- 日本語、英語、中国語、ベトナム語、ネパール語、ミャンマー語の切り替え
- カテゴリを選ぶと案内文を表示
- スマホ、iPad、PC向けのレスポンシブ表示
- 管理画面で案内文の追加、編集、削除
- 編集した内容を `guide-data.json` として書き出し

音声読み上げ機能は、受付運用では不要なため削除しています。

## 1. GitHubリポジトリ作成手順

1. GitHubにログインします。
2. 画面右上の `+` を押します。
3. `New repository` を選びます。
4. `Repository name` に分かりやすい名前を入力します。

例:

```text
himeji-driving-school-guide
```

5. `Public` を選びます。

GitHub FreeでGitHub Pagesを使う場合、公開リポジトリにしておくのが一番分かりやすいです。

6. `Add a README file` はオフのままで大丈夫です。
7. `Create repository` を押します。

## 2. ファイルのアップロード方法

1. 作成したリポジトリを開きます。
2. `Add file` を押します。
3. `Upload files` を選びます。
4. この `driving-school-guide` フォルダを開きます。
5. フォルダの中身をすべて選択して、GitHubのアップロード画面にドラッグします。

アップロードするもの:

```text
index.html
admin.html
guide-data.json
guide-data-fallback.js
app.js
admin.js
styles.css
.nojekyll
assets フォルダ
README.md
```

6. 画面下の `Commit changes` 欄に、説明を入力します。

例:

```text
Add multilingual guide app
```

7. `Commit changes` を押します。

`.nojekyll` が見えない場合は、アップロードできなくても基本表示には大きな影響はありません。ただし、GitHub Pagesで余計な変換をさせないため、可能なら一緒に入れてください。

## 3. GitHub Pagesの有効化方法

1. リポジトリ画面の上部にある `Settings` を押します。
2. 左メニューの `Pages` を押します。
3. `Build and deployment` の `Source` で `Deploy from a branch` を選びます。
4. `Branch` で `main` を選びます。
5. フォルダは `/ (root)` を選びます。
6. `Save` を押します。

公開処理には数十秒から数分かかります。GitHubの状況によっては、反映まで少し時間がかかることがあります。

## 4. 公開URLの確認方法

1. リポジトリの `Settings` を開きます。
2. 左メニューの `Pages` を開きます。
3. `Visit site` ボタン、または表示されているURLを確認します。

通常、公開URLは次の形になります。

```text
https://ユーザー名.github.io/リポジトリ名/
```

例:

```text
https://your-name.github.io/himeji-driving-school-guide/
```

公開後、以下のページが使えます。

```text
受付画面:
https://ユーザー名.github.io/リポジトリ名/

管理画面:
https://ユーザー名.github.io/リポジトリ名/admin.html
```

## 案内文の編集

案内文は `guide-data.json` で管理します。受付担当者が内容を変える場合は、公開された管理画面 `admin.html` を開いて編集し、`JSONを書き出す` を押してください。

書き出した `guide-data.json` をGitHub上の同名ファイルと差し替えると、公開ページにも反映できます。

### GitHub上で `guide-data.json` を差し替える方法

1. リポジトリで `guide-data.json` を開きます。
2. 右上の鉛筆アイコン、またはファイル編集ボタンを押します。
3. 管理画面から書き出した `guide-data.json` の内容に置き換えます。
4. `Commit changes` を押します。
5. 数十秒から数分後に公開ページへ反映されます。

直接ファイルを開いて確認するための予備データを更新したい場合は、`guide-data.json` の内容をもとに `guide-data-fallback.js` も更新してください。GitHub Pages上で使う本番環境では、通常 `guide-data.json` が優先されます。

## ロゴ

ロゴ画像は `assets/himeji-chuo-logo.png` です。別画像に差し替える場合は、画像を `assets` フォルダに入れて、`guide-data.json` の `school.logo` を変更してください。

```json
"logo": "./assets/himeji-chuo-logo.png"
```

## うまく表示されないとき

- `404` になる場合: `index.html` がリポジトリ直下にあるか確認してください。
- デザインが崩れる場合: `styles.css` と `assets` フォルダがアップロードされているか確認してください。
- カテゴリが出ない場合: `guide-data.json` がアップロードされているか確認してください。
- 更新が反映されない場合: 数分待ってから再読み込みしてください。
