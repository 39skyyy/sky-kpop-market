# SKY — K-pop 周邊市集

K-pop 二手周邊交換與買賣市集前端應用程式（React + Vite + Tailwind CSS + TypeScript），支援商品搜尋、團體分類篩選、收藏、商品詳情購買與上架功能。

## 本機執行方式

### 環境需求

- Node.js 22+（`package-lock.json` 中部分套件要求 `^20.19.0 || >=22.12.0` / `>=22.13.0`）
- npm

> **Windows 提示**：若 PowerShell 找不到指令，或執行 `npm` 時出現執行原則限制（`PSSecurityException`），可改用完整路徑與 `npm.cmd`：
>
> ```powershell
> $env:Path = "C:\Program Files\nodejs;C:\Program Files\Git\cmd;" + $env:Path
> & "C:\Program Files\nodejs\npm.cmd" install
> ```

### 安裝與啟動

```bash
# 安裝相依套件
npm install

# 啟動本機開發伺服器（預設 http://localhost:3000）
npm run dev
```

### 其他常用指令

```bash
# TypeScript 型別檢查
npm run lint

# 打包正式版到 dist/
npm run build

# 在本機預覽 dist/ 打包結果
npm run preview
```

### 環境變數

- 範例檔：[.env.example](.env.example)
- 若需設定本機環境變數，請複製為 `.env` 後填寫；`.gitignore` 已排除 `.env*`（保留 `.env.example`），切勿將真實金鑰提交至 Git。

## GitHub Pages 部署說明

本專案已透過 GitHub Actions 設定自動部署至 GitHub Pages：

- 設定檔：[.github/workflows/deploy.yml](.github/workflows/deploy.yml)
- 觸發條件：推送至 `main` 分支（或於 Actions 頁面手動觸發 `workflow_dispatch`）
- 權限設定：`contents: read`、`pages: write`、`id-token: write`
- 使用官方 Actions：
  - `actions/checkout@v4`
  - `actions/setup-node@v4`（`node-version: '22'`、`cache: npm`）
  - `actions/configure-pages@v5`
  - `actions/upload-pages-artifact@v3`（上傳 `./dist`）
  - `actions/deploy-pages@v4`
- 子路徑相容：`vite.config.ts` 已設定 `base: './'`，打包後資源會使用相對路徑（例如 `./assets/...`），適合部署在 `https://<username>.github.io/<repo>/`。

### 首次啟用步驟

1. 確認已將相關變更（包含 `package-lock.json`、`.github/workflows/deploy.yml`、`vite.config.ts`、`.gitignore`、`package.json`、`README.md`）commit 並 push 至 `main`。
   - workflow 使用 `cache: npm` 與 `npm ci`，因此必須一併提交 `package-lock.json`。
2. 前往 GitHub 儲存庫的 **Settings → Pages**。
3. 在 **Build and deployment → Source** 選擇 **GitHub Actions**。
4. 推送至 `main` 後，到 **Actions** 分頁確認 `Deploy to GitHub Pages` 執行成功即可瀏覽網站。

## 操作記錄（GitHub Pages 部署準備）

日期：2026-12-25

- **現況檢查**：未改動 `src/` 內任何 App 功能與設計。確認先前已有未提交變更：`vite.config.ts`、`.gitignore`、`package.json`（`esbuild` 由 `^0.25.0` 調整為 `^0.28.0`）以及 `.github/workflows/deploy.yml`（未重複建立）。
- **環境檢查**：本機 Node.js 為 `v26.15.1`（`C:\Program Files\nodejs`），npm 為 `11.21.3`，Git 位於 `C:\Program Files\Git\cmd\git.exe`。因 PowerShell 執行原則限制，改用 `npm.cmd` 執行 npm 指令。
- **Vite 設定確認**：`vite.config.ts` 已包含 `base: './'`。
- **GitHub Actions workflow 確認**：`.github/workflows/deploy.yml` 已存在且設定正確（push `main` 自動打包 `./dist`、使用官方 actions、具備正確 `permissions` 與 `concurrency`）。
- **`.gitignore` 確認**：已排除 `node_modules/`、`dist/`、`*.log`、`logs/`、`.env*`（並保留 `!.env.example`）。
- **套件安裝**：執行 `npm.cmd install` 成功（新增 175 個套件，0 vulnerabilities），並產生 `package-lock.json`。
- **型別與打包驗證**：
  - `npm.cmd run lint`（`tsc --noEmit`）通過，無錯誤。
  - `npm.cmd run build` 成功（約 523ms），產出 `dist/index.html`、`dist/assets/index-Bdc2FL1f.css` 與 `dist/assets/index-B3nTWvn4.js`。
  - 檢查 `dist/index.html` 確認 script 與 stylesheet 均為相對路徑 `./assets/...`。
- **文件補齊**：新增本 `README.md`，記錄本機執行方式、GitHub Pages 部署說明與操作記錄。
- **提交狀態**：依指示未執行 `git commit`。
