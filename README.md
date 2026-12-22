# 諧音單字大冒險 (TOEIC Pun Quest) 🐕💡

專為 **親子每日共學** 設計的離線多益與常用英文單字互動遊戲！內建 **10,000 個常用英文單字（100% 離線）**，包含 **120 個獨家手寫多益爆笑諧音卡** ＋ **9,880 個台灣繁體高頻常用字（5 大難度分級、字根拆解、諧音助記與語意圖示）**、**8 大冒險主題島** 與 **親子雙人同樂 PK 賽**。

## 📲 直接安裝 APK（OPPO / Android 手機）
👉 **[點此一鍵下載 ToeicPunQuest-v1.1.0.apk](https://github.com/EasonHsu1229/toeic-pun-quest/raw/main/releases/ToeicPunQuest-v1.1.0.apk)**（100% 離線 10,000 單字庫）

- **手機直接安裝**：在 OPPO 手機瀏覽器點開上方下載連結，允許「安裝未知來源應用程式」即可完成。
- **透過電腦 USB (ADB) 一行安裝（Windows PowerShell）**：
  ```powershell
  $p = "$env:TEMP\ToeicPunQuest-v1.1.0.apk"; Invoke-WebRequest -Uri "https://github.com/EasonHsu1229/toeic-pun-quest/raw/main/releases/ToeicPunQuest-v1.1.0.apk" -OutFile $p; adb install -r $p
  ```

## 🍎 安裝到 iPhone 與 iPad（全螢幕離線 App，免電腦、永不過期）
👉 **[用 Safari 開啟 iOS / iPadOS 版](https://easonhsu1229.github.io/toeic-pun-quest/)**

1. 在 iPhone 或 iPad 上使用 **Safari** 開啟上方網址。
2. 點擊底部（iPad 為右上角）的 **分享按鈕（方框＋向上箭頭）**。
3. 往下滑選擇 **「加入主畫面」** → 點「**新增**」。
4. 桌布就會出現柴柴 App 圖示，點開即為全螢幕 App，並自動將 10,000 個單字完整快取成 **100% 離線可玩**！

## ✨ 主要特色
- **📚 10,000 個離線常用單字（6 級一鍵切換）**：`⭐ 精選 120`、`🌱 基礎 1,000`、`📘 常用 2,500`、`💼 多益 5,000`、`🚀 進階 7,500`、`👑 全部 10,000`，小朋友預設從基礎 1,000 字開始、大人可直接挑戰全庫 10,000 字！
- **👨‍👧 親子雙人檔案**：內建「🐣 小冒險家（每日 5 字、慢速發音、自動顯示諧音）」與「🦁 大冒險家（每日 10 字、標準語速）」，各自累積連勝打卡與星星。
- **💡 120 個多益核心字 + 獨家諧音記憶法**：例如 `schedule`（是給豬的）、`deadline`（爹的賴）、`budget`（巴結他）、`itinerary`（愛踢哪裡）、`voucher`（哇好賺）。
- **🎮 五種互動遊戲模式**：
  - 🌟 每日闖關冒險（圖文閃卡 → 互動測驗 → 7 日打卡印章）
  - ⚔️ 親子雙人同樂 PK 賽（上下 180° 分割螢幕，面對面搶答）
  - 🫧 諧音泡泡大作戰（物理防重疊浮動泡泡連擊）
  - 🧩 拼字小列車（聽發音拼字母，支援提示救援）
  - 🎯 聽音快問快答 & 📚 諧音圖鑑
- **🔊 100% 離線＋原生 Android 語音**：透過 `TextToSpeech` 提供清晰英語發音（標準 / 慢速切換）與觸覺震動回饋。

## 🛠️ 自行重新編譯 APK
需要 Android SDK Build Tools 35、Platform Android-35 與 JDK 11+：
```bash
./build_apk.sh
```
