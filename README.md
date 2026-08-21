# 藥劑學 I 互動教材（Pharmaceutics I）

繁體中文／英文可切換的 **廖嘉鴻 2024 Pharmaceutics I** 講義學習頁（9 章）。

- 來源講義：北醫藥劑學科投影片（142 頁）
- 狀態：草稿／NEEDS_CHECK（公式與部分 OCR 仍待人工核對）
- 授權：講義內容版權屬原講者；本站的 HTML 編排為學習用途

## 閱讀

GitHub Pages 首頁會導向章節目錄：

`subjects/pharmaceutics/index.html`

章節可從閱讀設定切換中／英文正文；公式與圖表共用。

## 本機預覽

```powershell
python -m http.server 8000
```

然後開啟 `http://localhost:8000/subjects/pharmaceutics/index.html`

## 更新

由主專案 `html for learning structures` 執行：

```powershell
python scripts/sync_pharmaceutics_pages.py --apply
```

再於本目錄 commit 並 push。
