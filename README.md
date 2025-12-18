# ⚽ Football Player Portfolio

> Professional football player portfolio generator with PDF export, QR codes, and multi-language support.

![License](https://img.shields.io/badge/license-MIT-blue.svg)
![Version](https://img.shields.io/badge/version-2.0.0-green.svg)
![Languages](https://img.shields.io/badge/languages-RU%20%7C%20EN-orange.svg)

## 📸 Preview

A modern, interactive portfolio system for football players featuring:
- 📄 Multi-page PDF export
- 📊 Skills radar chart
- 📱 QR codes for video highlights
- 🌐 Multi-language support (Russian & English)
- 💾 Local data persistence

## 🚀 Quick Start

### Prerequisites
- Python 3.x (for local server)
- Modern web browser (Chrome, Firefox, Edge, Safari)

### Installation

```bash
# Clone the repository
git clone https://github.com/YOUR_USERNAME/football-portfolio.git

# Navigate to project directory
cd football-portfolio

# Start the local server
python start_server.py
```

### Access the Portfolio

| Version | URL |
|---------|-----|
| 🇷🇺 Russian | http://localhost:8005/ |
| 🇺🇸 English | http://localhost:8005/en |

## 📁 Project Structure

```
football-portfolio/
├── 📄 README.md                    # This file
├── 📄 README-EN.md                 # English documentation
├── 🐍 start_server.py              # Python HTTP server
│
├── 📁 portfolio/                   # Main application
│   ├── 📄 index.html               # Russian version (main)
│   ├── 📄 index-en.html            # English version
│   ├── 📜 app.js                   # Russian JavaScript
│   ├── 📜 app-en.js                # English JavaScript
│   ├── 🎨 styles.css               # Shared styles
│   ├── 📊 portfolio-data (12).json # Russian data
│   ├── 📊 portfolio-data-en.json   # English data
│   └── 📁 Видео/                   # Video highlights
│       └── *.mp4                   # Video files
│
├── 📁 backups/                     # Project backups
└── 📁 .vscode/                     # VS Code settings
```

## ✨ Features

### 📝 Player Profile
- Personal information (name, age, nationality)
- Physical attributes (height, weight, preferred foot)
- Club and contract details
- Professional photo upload

### 📊 Statistics & Skills
- Season statistics (matches, goals, assists)
- Interactive radar chart for skills visualization
- Detailed performance metrics
- Physical fitness data

### 🎬 Media Integration
- Video highlights upload
- YouTube/Vimeo URL support
- QR code generation for video links
- Clickable QR codes in PDF

### 📄 Export Options
- **PDF Export** - Multi-page professional document
- **PNG Export** - Individual page images
- **Preview Mode** - Review before export
- **Data Save/Load** - JSON format

### 🌐 Multi-Language
- Full Russian version
- Full English version
- Independent data storage
- Shared video resources

## 🛠️ Technical Stack

| Technology | Purpose |
|------------|---------|
| HTML5 | Structure |
| CSS3 | Styling & Animations |
| JavaScript (ES6+) | Application Logic |
| Chart.js | Radar Chart |
| html2canvas | Page Rendering |
| jsPDF | PDF Generation |
| QRCode.js | QR Code Generation |
| Python | Local HTTP Server |

## 📊 Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                    FOOTBALL PORTFOLIO SYSTEM                     │
├─────────────────────────────────────────────────────────────────┤
│                                                                  │
│  ┌──────────────┐    ┌──────────────┐    ┌──────────────┐       │
│  │   Browser    │    │   Browser    │    │   Browser    │       │
│  │   (User 1)   │    │   (User 2)   │    │   (User N)   │       │
│  └──────┬───────┘    └──────┬───────┘    └──────┬───────┘       │
│         │                   │                   │                │
│         └───────────────────┼───────────────────┘                │
│                             │                                    │
│                             ▼                                    │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                   Python HTTP Server                     │    │
│  │                   (start_server.py)                      │    │
│  │                   Port: 8005                             │    │
│  └─────────────────────────┬───────────────────────────────┘    │
│                             │                                    │
│         ┌───────────────────┼───────────────────┐                │
│         │                   │                   │                │
│         ▼                   ▼                   ▼                │
│  ┌─────────────┐    ┌─────────────┐    ┌─────────────┐          │
│  │  /          │    │  /en        │    │  /static    │          │
│  │  Russian    │    │  English    │    │  Assets     │          │
│  │  Version    │    │  Version    │    │  (CSS/JS)   │          │
│  └──────┬──────┘    └──────┬──────┘    └─────────────┘          │
│         │                   │                                    │
│         ▼                   ▼                                    │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                    FRONTEND LAYER                        │    │
│  ├─────────────────────────────────────────────────────────┤    │
│  │                                                          │    │
│  │  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐      │    │
│  │  │ index.html  │  │index-en.html│  │ styles.css  │      │    │
│  │  │ (Russian)   │  │ (English)   │  │ (Shared)    │      │    │
│  │  └──────┬──────┘  └──────┬──────┘  └─────────────┘      │    │
│  │         │                │                               │    │
│  │         ▼                ▼                               │    │
│  │  ┌─────────────┐  ┌─────────────┐                       │    │
│  │  │   app.js    │  │  app-en.js  │                       │    │
│  │  │ (Russian)   │  │ (English)   │                       │    │
│  │  └──────┬──────┘  └──────┬──────┘                       │    │
│  │         │                │                               │    │
│  │         └────────┬───────┘                               │    │
│  │                  │                                       │    │
│  │                  ▼                                       │    │
│  │  ┌─────────────────────────────────────────────────┐    │    │
│  │  │              CORE MODULES                        │    │    │
│  │  ├─────────────────────────────────────────────────┤    │    │
│  │  │                                                  │    │    │
│  │  │  ┌──────────┐ ┌──────────┐ ┌──────────┐        │    │    │
│  │  │  │  Photo   │ │  Video   │ │  Radar   │        │    │    │
│  │  │  │  Upload  │ │  Upload  │ │  Chart   │        │    │    │
│  │  │  └──────────┘ └──────────┘ └──────────┘        │    │    │
│  │  │                                                  │    │    │
│  │  │  ┌──────────┐ ┌──────────┐ ┌──────────┐        │    │    │
│  │  │  │   QR     │ │   PDF    │ │   Data   │        │    │    │
│  │  │  │  Code    │ │  Export  │ │  Manager │        │    │    │
│  │  │  └──────────┘ └──────────┘ └──────────┘        │    │    │
│  │  │                                                  │    │    │
│  │  └─────────────────────────────────────────────────┘    │    │
│  │                                                          │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                    DATA LAYER                            │    │
│  ├─────────────────────────────────────────────────────────┤    │
│  │                                                          │    │
│  │  ┌─────────────────┐    ┌─────────────────┐             │    │
│  │  │  localStorage   │    │  JSON Files     │             │    │
│  │  │  (User Data)    │    │  (Default Data) │             │    │
│  │  ├─────────────────┤    ├─────────────────┤             │    │
│  │  │ footballPortfolio│   │ portfolio-data  │             │    │
│  │  │ footballPortfolioEN│ │ portfolio-data-en│            │    │
│  │  └─────────────────┘    └─────────────────┘             │    │
│  │                                                          │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                  │
│  ┌─────────────────────────────────────────────────────────┐    │
│  │                 EXTERNAL LIBRARIES                       │    │
│  ├─────────────────────────────────────────────────────────┤    │
│  │                                                          │    │
│  │  ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐   │    │
│  │  │ Chart.js │ │html2canvas│ │  jsPDF   │ │QRCode.js │   │    │
│  │  │ (Charts) │ │(Rendering)│ │  (PDF)   │ │(QR Codes)│   │    │
│  │  └──────────┘ └──────────┘ └──────────┘ └──────────────┘│    │
│  │                                                          │    │
│  └─────────────────────────────────────────────────────────┘    │
│                                                                  │
└─────────────────────────────────────────────────────────────────┘
```

## 📱 Page Structure

```
┌─────────────────────────────────────────────────────────────┐
│                      PDF DOCUMENT                            │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  ┌─────────────┐  ┌─────────────┐  ┌─────────────┐         │
│  │   PAGE 1    │  │   PAGE 2    │  │   PAGE 3    │         │
│  │             │  │             │  │             │         │
│  │  Player     │  │  Season     │  │  Video      │         │
│  │  Profile    │  │  Statistics │  │  Highlights │         │
│  │             │  │             │  │             │         │
│  │  • Photo    │  │  • Stats    │  │  • Preview  │         │
│  │  • Info     │  │  • Chart    │  │  • QR Code  │         │
│  │  • Club     │  │  • Metrics  │  │  • Links    │         │
│  │             │  │             │  │             │         │
│  └─────────────┘  └─────────────┘  └─────────────┘         │
│                                                              │
│  ┌─────────────┐                                            │
│  │   PAGE 4    │                                            │
│  │             │                                            │
│  │  Career     │                                            │
│  │  History    │                                            │
│  │             │                                            │
│  │  • Seasons  │                                            │
│  │  • Clubs    │                                            │
│  │  • Awards   │                                            │
│  │             │                                            │
│  └─────────────┘                                            │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## 🔧 Configuration

### Server Port
Edit `start_server.py` to change the default port:
```python
PORT = 8005  # Change to desired port
```

### Default Data
Edit JSON files to change default player data:
- `portfolio/portfolio-data (12).json` - Russian
- `portfolio/portfolio-data-en.json` - English

## 📝 Usage Guide

### 1. Edit Player Information
- Click on any field to edit
- Changes are saved automatically to localStorage

### 2. Upload Media
- Click "Change Photo" to upload player photo
- Enter YouTube URL or upload video file for highlights

### 3. Export Portfolio
- **Preview** - Review the portfolio before export
- **Export to PDF** - Generate multi-page PDF document
- **Export as PNG** - Save individual pages as images

### 4. Save/Load Data
- **Save Data** - Save current data to localStorage
- **Load Data** - Load data from JSON file
- **Check Data** - Debug localStorage contents

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👤 Author

**Football Portfolio Project**

## 🙏 Acknowledgments

- [Chart.js](https://www.chartjs.org/) - Beautiful charts
- [html2canvas](https://html2canvas.hertzen.com/) - Screenshots
- [jsPDF](https://github.com/parallax/jsPDF) - PDF generation
- [QRCode.js](https://github.com/davidshimjs/qrcodejs) - QR codes

---

⭐ **Star this repository if you find it useful!**
