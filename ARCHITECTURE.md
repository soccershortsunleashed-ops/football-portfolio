# 📊 Football Portfolio - Architecture Diagram

## System Overview

```mermaid
graph TB
    subgraph "🌐 Client Layer"
        B1[🖥️ Browser - Russian]
        B2[🖥️ Browser - English]
    end

    subgraph "🔧 Server Layer"
        S[🐍 Python HTTP Server<br/>Port 8005]
    end

    subgraph "📁 Application Layer"
        subgraph "Russian Version"
            RH[📄 index.html]
            RJ[📜 app.js]
            RD[📊 portfolio-data.json]
        end
        
        subgraph "English Version"
            EH[📄 index-en.html]
            EJ[📜 app-en.js]
            ED[📊 portfolio-data-en.json]
        end
        
        CSS[🎨 styles.css<br/>Shared Styles]
        VID[🎬 Видео/<br/>Video Files]
    end

    subgraph "💾 Data Layer"
        LS1[(localStorage<br/>footballPortfolio)]
        LS2[(localStorage<br/>footballPortfolioEN)]
    end

    subgraph "📚 External Libraries"
        CJS[📊 Chart.js]
        H2C[🖼️ html2canvas]
        PDF[📄 jsPDF]
        QR[📱 QRCode.js]
    end

    B1 --> S
    B2 --> S
    S --> RH
    S --> EH
    S --> CSS
    S --> VID
    
    RH --> RJ
    EH --> EJ
    RJ --> RD
    EJ --> ED
    
    RJ --> LS1
    EJ --> LS2
    
    RJ --> CJS
    RJ --> H2C
    RJ --> PDF
    RJ --> QR
    
    EJ --> CJS
    EJ --> H2C
    EJ --> PDF
    EJ --> QR
```

## Module Architecture

```mermaid
graph LR
    subgraph "📜 JavaScript Modules"
        subgraph "Core"
            INIT[🚀 Initialization]
            DATA[💾 Data Manager]
        end
        
        subgraph "UI Components"
            PHOTO[📷 Photo Upload]
            VIDEO[🎬 Video Upload]
            CHART[📊 Radar Chart]
            FORM[📝 Form Handler]
        end
        
        subgraph "Export"
            PDFEX[📄 PDF Export]
            PNGEX[🖼️ PNG Export]
            PREV[👁️ Preview]
        end
        
        subgraph "Utilities"
            QRGEN[📱 QR Generator]
            NOTIFY[🔔 Notifications]
            VALID[✅ Validation]
        end
    end

    INIT --> DATA
    INIT --> PHOTO
    INIT --> VIDEO
    INIT --> CHART
    INIT --> FORM
    
    DATA --> PDFEX
    DATA --> PNGEX
    DATA --> PREV
    
    PDFEX --> QRGEN
    PNGEX --> NOTIFY
    PREV --> NOTIFY
```

## Data Flow

```mermaid
sequenceDiagram
    participant U as 👤 User
    participant B as 🌐 Browser
    participant JS as 📜 JavaScript
    participant LS as 💾 localStorage
    participant PDF as 📄 PDF Generator

    U->>B: Open Portfolio
    B->>JS: Load Application
    JS->>LS: Check Saved Data
    
    alt Has Saved Data
        LS-->>JS: Return Data
        JS->>B: Populate Form
    else No Saved Data
        JS->>JS: Load Default JSON
        JS->>B: Populate Form
    end
    
    U->>B: Edit Fields
    B->>JS: Handle Input
    JS->>LS: Auto-save Data
    
    U->>B: Click Export PDF
    B->>JS: Trigger Export
    JS->>JS: Prepare Pages
    JS->>JS: Generate QR Code
    JS->>PDF: Create PDF
    PDF-->>B: Download File
    B-->>U: PDF Downloaded
```

## Page Structure

```mermaid
graph TB
    subgraph "📄 PDF Document"
        P1[📋 Page 1<br/>Player Profile]
        P2[📊 Page 2<br/>Statistics]
        P3[🎬 Page 3<br/>Video Highlights]
        P4[🏆 Page 4<br/>Career History]
    end

    subgraph "Page 1 Content"
        P1A[📷 Photo]
        P1B[👤 Personal Info]
        P1C[⚽ Club Details]
        P1D[📏 Physical Data]
    end

    subgraph "Page 2 Content"
        P2A[📈 Season Stats]
        P2B[🎯 Radar Chart]
        P2C[📊 Detailed Metrics]
        P2D[💪 Fitness Data]
    end

    subgraph "Page 3 Content"
        P3A[🎬 Video Preview]
        P3B[📱 QR Code]
        P3C[🔗 Video Links]
    end

    subgraph "Page 4 Content"
        P4A[📅 Career Timeline]
        P4B[🏅 Achievements]
        P4C[📝 Notes]
    end

    P1 --> P1A
    P1 --> P1B
    P1 --> P1C
    P1 --> P1D

    P2 --> P2A
    P2 --> P2B
    P2 --> P2C
    P2 --> P2D

    P3 --> P3A
    P3 --> P3B
    P3 --> P3C

    P4 --> P4A
    P4 --> P4B
    P4 --> P4C
```

## File Dependencies

```mermaid
graph TD
    subgraph "HTML Files"
        IH[index.html]
        IEH[index-en.html]
    end

    subgraph "JavaScript Files"
        AJ[app.js]
        AEJ[app-en.js]
    end

    subgraph "Data Files"
        DJ[portfolio-data.json]
        DEJ[portfolio-data-en.json]
    end

    subgraph "Shared Resources"
        CSS[styles.css]
        VID[Видео/]
    end

    subgraph "External CDN"
        CHARTJS[Chart.js]
        H2C[html2canvas]
        JSPDF[jsPDF]
        QRCODE[QRCode.js]
    end

    IH --> AJ
    IH --> CSS
    IH --> CHARTJS
    IH --> H2C
    IH --> JSPDF
    IH --> QRCODE

    IEH --> AEJ
    IEH --> CSS
    IEH --> CHARTJS
    IEH --> H2C
    IEH --> JSPDF
    IEH --> QRCODE

    AJ --> DJ
    AJ --> VID
    
    AEJ --> DEJ
    AEJ --> VID
```

## Technology Stack

```mermaid
pie title Technology Distribution
    "HTML5" : 20
    "CSS3" : 25
    "JavaScript" : 40
    "Python" : 5
    "External Libraries" : 10
```

---

## 📝 Notes

- All diagrams are created using [Mermaid](https://mermaid.js.org/)
- View these diagrams on GitHub or any Mermaid-compatible viewer
- The architecture supports easy extension for additional languages
