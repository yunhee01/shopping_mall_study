## Summary
SauceDemo（ECサイト）のTest caseを自動化

---

##  技術スタック/構成
- Language : TypeScript
- Framework: Playwright
- Design Pattern: Page Object Model (POM)

---

## Test Cases

### TC-01: 商品のカート追加および決済フローの検証
* **テスト目的:** 任意の商品の購入が問題なくできること
* **テスト手順:**
    1. テストアカウントででログインする。（`standard_user` / `secret_sauce`）
    2. 商品一覧画面から商品の `Add to cart` ボタンをクリックする。
    3. カートアイコンをクリックし、カートページに遷移する。
    4. 商品が正しくカートに入っていることを確認し、`Checkout` ボタンをクリックする。
    5. 配送情報を入力し、`Continue` ボタンをクリックする。
    6. 支払い情報および合計金額を確認し、`Finish` ボタンをクリックする。
* **期待される結果:**
    - 最終画面のURLが `/checkout-complete.html` に遷移すること。
    - 画面中央に `"Thank you for your order!"` という決済完了のアナウンスメッセージが正常に表示されること。

---

### TC-02: 商品ソート機能の検証（価格の安い順）
* **テスト目的:** 商品一覧ページのソートを「価格の安い順」に変更した際、正しく昇順にソートされるかを全件検証する。
* **テスト手順:**
    1. テストアカウントででログインする。（`standard_user` / `secret_sauce`）
    2. 画面右上に配置されているソートドロップダウンをクリックする。
    3. オプションの中から `Price (low to high)` を選択する。
* **期待される結果:**
    - 商品の表示順が 価格が安い順に変わっていること

---

## ローカル環境での実行方法
以下のコマンドを順番に実行してください。

```bash
# 1. 依存パッケージのインストール
npm install

# 2. Playwright専用ブラウザのインストール
npx playwright install

# 3. テストの実行
npx playwright test

# 4. テスト実行結果レポートの確認
npx playwright show-report