# Football Player Portfolio - English Version

## 🚀 Quick Start

1. **Start the server:**
   ```bash
   python start_server.py
   ```

2. **Open in browser:**
   - **Russian version:** http://localhost:8005/index.html
   - **English version:** http://localhost:8005/en

## 📋 What's New in English Version

### ✅ Fully Translated Content
- **Player Name:** Коваленко Егор → **Egor Kovalenko**
- **Position:** Атакующий полузащитник → **Attacking Midfielder**
- **Club:** ФК "Сочи" → **FC Sochi**
- **Nationality:** Россия → **Russia**
- **All interface elements** translated to English

### 🏆 Achievements Translation
- **Бронза ЮФЛ-ЮГ** → **Youth League South Bronze Medal**

### 💪 Leadership Description (AI-Translated)
**Russian:** "Проявляет лидерские качества через личный пример, находя нестандартные решения для взлома обороны соперника. Вдохновляет команду на активные действия в финальной трети поля и мотивирует партнеров играть до конца."

**English:** "Demonstrates leadership qualities through personal example, finding innovative solutions to break down opponent defenses. Inspires the team to take active actions in the final third and motivates teammates to play until the end."

## 📁 File Structure

```
portfolio/
├── index.html          # Russian version
├── index-en.html       # English version
├── app.js              # Russian JavaScript
├── app-en.js           # English JavaScript
├── portfolio-data (12).json    # Russian data
├── portfolio-data-en.json      # English data
├── styles.css          # Shared styles
└── Видео/              # Video files (shared)
```

## 🌐 Features

### Both Versions Support:
- ✅ Interactive forms for editing player data
- ✅ Skills radar chart
- ✅ Photo and video upload
- ✅ PDF and PNG export
- ✅ Data save/load functionality
- ✅ QR codes for video links
- ✅ All video materials from "Видео" folder

### English-Specific Features:
- ✅ Separate localStorage key (`footballPortfolioEN`)
- ✅ English data pre-loaded from JSON
- ✅ All labels and placeholders in English
- ✅ Proper date formatting
- ✅ English measurement units

## 🔧 Technical Details

### Data Storage
- **Russian version:** `localStorage.footballPortfolio`
- **English version:** `localStorage.footballPortfolioEN`

### URL Routes
- `/` or `/index.html` → Russian version
- `/en` or `/english` → English version
- `/portfolio-data-en.json` → English data file

## 🎯 Usage

1. **For Russian audience:** Use http://localhost:8005/
2. **For International audience:** Use http://localhost:8005/en
3. **Data is independent** between versions
4. **Video files are shared** between both versions

## 📊 Player Data (English)

- **Name:** Egor Kovalenko
- **Position:** Attacking Midfielder
- **Birth Date:** June 18, 2008
- **Nationality:** Russia
- **Height:** 177 cm
- **Weight:** 66.3 kg
- **Preferred Foot:** Right
- **Current Club:** FC Sochi
- **Contract:** Active until 2025-12-31

### Season Statistics
- **2024 Season:** 26 matches, 6 goals, 5 assists
- **2025 Season:** 15 matches (current)

### Physical Data
- **Top Speed:** 25 km/h
- **30m Sprint:** 4.19 sec
- **Jump Height:** 37.6 cm
- **Long Jump:** 236 cm

## 🛠️ Development

To modify the English version:
1. Edit `portfolio/index-en.html` for HTML structure
2. Edit `portfolio/app-en.js` for JavaScript functionality
3. Edit `portfolio/portfolio-data-en.json` for default data
4. Styles are shared in `portfolio/styles.css`

## 🌍 Internationalization

The portfolio now supports:
- 🇷🇺 Russian (original)
- 🇺🇸 English (new)

Both versions are fully functional and independent, allowing for different audiences and use cases.