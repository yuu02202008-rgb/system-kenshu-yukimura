# 第8週 — 最終仕上げ

この週は、これまでのBook Libraryを最初から起動し、画面・API・データベースがつながっていることを確認します。

## 起動

1. Docker Desktopを起動します。
2. `.env.example`を`.env`へコピーして、2つのパスワードを自分用に変更します。
3. リポジトリのルートで実行します。

```sh
docker compose up -d --build --wait
```

4. 新しいDBの場合だけ、スキーマとサンプルデータを入れます。

```sh
docker compose exec -T database sh -c 'mysql --default-character-set=utf8mb4 -uroot -p"$MYSQL_ROOT_PASSWORD" training' < project/sql/schema.sql
docker compose exec -T database sh -c 'mysql --default-character-set=utf8mb4 -uroot -p"$MYSQL_ROOT_PASSWORD" training' < project/sql/seed.sql
```

既存DBには同じシードを再度入れないでください。`.env`はGitに追加しません。

## 動作確認

ブラウザーで`http://localhost:8000`を開き、次の順に操作します。

1. 最初の3冊が表示される。
2. タイトルか著者を検索すると、一覧が絞り込まれる。
3. 「本を追加」から必須項目を空欄で送信すると、入力欄にエラーが出る。
4. 本を追加すると一覧に表示され、ページを再読み込みしても残っている。
5. 編集した本の内容が一覧とDBに反映される。
6. 削除した本が一覧から消え、再読み込み後も戻らない。
7. 画面幅を狭くして、ボタンや入力欄が画面からはみ出さず使える。

通信中は操作ボタンが無効になります。APIやDBで問題が起きた場合は、画面にエラーが表示されます。

## デモの流れ

1. `docker-compose.yml`、`.env.example`、`project/sql/schema.sql`を開いて構成を説明する。
2. `docker compose up -d --build --wait`でPHP/ApacheとMySQLを起動する。
3. ブラウザーで本一覧を表示する。
4. 本を追加し、編集して、最後に削除する。
5. 検索と空の入力時のエラーを見せる。
6. `project/api/`、`project/config/`、`project/frontend/assets/js/`を開き、画面からAPI、DBへつながる場所を説明する。

デモは実際に操作して行います。チームメイトのレビュー、メンター立ち会いのデモ、PRのmainへのマージは、該当する人と一緒に行ってください。
