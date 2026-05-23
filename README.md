# 金笠燒烤麵食館 線上菜單

手機版多語言靜態餐廳菜單，支援繁中 / EN / 日本語 / 한국어。

## 本地開發

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # 建置至 dist/
npm run preview  # 預覽 build 結果
```

## 部署到 GitHub Pages

1. Push 到 `main` 分支，GitHub Actions 自動建置並部署
2. 首次需至 **Settings → Pages → Source** 選擇 **GitHub Actions**
3. 部署後可透過 `https://<username>.github.io/<repo-name>/` 存取

## 更新菜單

- 編輯 `src/data/menu-raw.ts`（中文原始資料）
- 同步更新 `src/data/menu-i18n.ts`（四語言完整資料）
- 品項照片放入 `public/images/`，並將 `image` 欄位設為檔名
