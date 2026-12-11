
# Personal Portfolio — Design Guidelines

## Project Overview

黃苡恩 Yi En Huang 的個人簡歷與作品集網站。

以資訊科技、活動企劃與影像創作為主要內容，
呈現個人學習歷程、技能及專案作品。

## Design Direction

- 奶白與薰衣草紫配色。
- 簡約、自然、有個人特色的編輯式排版。
- 適度使用不對稱布局與留白。
- 以真實照片及作品為主要視覺素材。
- 避免過度模板化與常見的 AI 生成網站風格。

## Color Palette

| Usage | Color |
|---|---|
| Background | #FAF8F4 |
| Secondary Background | #EAE3F5 |
| Accent | #C2AFDD |
| Primary | #8671A5 |
| Text | #332D40 |

正式開發時可依照文字對比度與照片色調微調。

## Design Rules

- 避免無意義的漸層、光暈及背景裝飾。
- 避免大量重複的圓角卡片。
- 避免過多膠囊形標籤及裝飾性圖示。
- 不使用空泛的標語或誇大的履歷文案。
- 建立清楚的字體層次與視覺閱讀順序。
- 作品集使用卡片式布局，但保留適當的視覺變化。
- 動畫應具有目的，不影響閱讀及操作。
- 所有經歷、作品及技能皆以真實資訊為準。

## Technical Requirements

- 使用原生 HTML、CSS、JavaScript。
- 使用語意化 HTML 元素。
- 採用 Single Page Portfolio 架構。
- 支援響應式網頁設計。
- 確保寬度低於 600px 時仍可正常使用。
- 提供錨點平滑捲動。
- 提供 hover 或 transition 互動效果。
- 尊重使用者的減少動態效果設定。
- 重視文字對比度及鍵盤操作。
- 使用相對路徑，確保 GitHub Pages 正常運作。
- 程式碼應清楚且容易理解。

## AI Collaboration

本專案參考以下開源設計 Skills 的設計理念：

1. Anthropic — Frontend Design
   https://github.com/anthropics/skills/tree/main/skills/frontend-design

2. Taste Skill

3. Impeccable
   https://impeccable.style

上述 Skills 作為設計與檢查的參考，
並非直接套用現成網站模板。

AI 協作時應：

- 遵守本文件的設計方向。
- 解釋重要程式碼及其用途。
- 不擅自新增未確認的個人資訊。
- 不為了視覺效果增加不必要的程式複雜度。
- 完成後檢查桌面版與手機版的呈現。

## Version Control

- 使用具有明確意義的 Commit Message。
- 使用功能分支及 Pull Request 開發。
- 使用 git revert 練習版本回復。
- Skills 區塊進行 A/B 版本實驗。
- A/B 版本使用相同技能內容。
- 僅將選定的 A/B 版本合併至 main。
- 使用 GitHub Pages 部署正式網站。
