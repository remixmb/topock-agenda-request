# Historical Asset Generation Guide

> The recipients and meeting details in this file describe the August 2024 campaign assets and are retained only to reproduce that archive. Do not use them for a current request. The root `index.html` and [source notes](SOURCES.md) are the maintained artifacts.

This guide explains how to generate the actual PNG, PDF, and QR code files from the HTML templates.

## Required Assets

The following files need to be generated and placed in the `assets/` folder:

1. **`agenda_request_qr.png`** - QR code (160x160px)
2. **`Topock_Agenda_Request_Flyer.png`** - Full flyer (letter aspect)
3. **`Topock_Agenda_Request_Flyer_Square.png`** - Square flyer (1080x1080px)
4. **`Topock_Agenda_Request_Flyer.pdf`** - PDF version of the flyer

## Step-by-Step Instructions

### 1. Generate QR Code

1. Go to [qr-code-generator.com](https://www.qr-code-generator.com/) or any QR generator
2. Copy this mailto link:
   ```
   mailto:klee@topockschool.com,jgardner@topockschool.com,dspiegel@topockschool.com,cjuarez@topockschool.com,lhewlett@topockschool.com,tinabobo@topockschool.com?subject=Request%20to%20Add%20Agenda%20Item%20%E2%80%93%20Consolidation%20Discussions&body=Dear%20Superintendent%20Lee%20and%20President%20Gardner%2C%0A%0APursuant%20to%20A.R.S.%20%C2%A7%2038-431.02%20%28Arizona%20Open%20Meeting%20Law%29%2C%20I%20respectfully%20request%20that%20the%20following%20item%20be%20placed%20on%20the%20agenda%20for%20the%20next%20Governing%20Board%20meeting%20of%20Topock%20Elementary%20School%20District%20%2312%2C%20scheduled%20for%20Thursday%2C%20August%2021st%20at%204%3A00%20p.m.%3A%0A%0AAgenda%20Item%20Requested%3A%0A%E2%80%9CDiscussion%20and%20possible%20action%20regarding%20consolidation%20of%20Topock%20Elementary%20School%20District%20%2312%20with%20an%20adjoining%20district%2C%20including%20but%20not%20limited%20to%20Mohave%20Valley%20Elementary%20School%20District%20%2316%2C%20pursuant%20to%20A.R.S.%20%C2%A7%2015-459.%E2%80%9D%0A%0AAs%20a%20community%20member%2C%20I%20believe%20it%20is%20critical%20that%20the%20Governing%20Board%20openly%20deliberate%20this%20issue%2C%20given%20the%20district%E2%80%99s%20declining%20enrollment%20and%20rising%20tax%20burdens.%20Consolidation%20discussions%20are%20necessary%20to%20ensure%20transparency%20and%20responsible%20decision-making%20for%20our%20students%20and%20taxpayers.%0A%0APlease%20confirm%20receipt%20of%20this%20request%20and%20advise%20whether%20it%20will%20be%20included%20on%20the%20August%2021st%20meeting%20agenda.%0A%0ARespectfully%2C%0A%5BYour%20Full%20Name%5D%0A%5BYour%20Address%5D%0A%5BYour%20Phone%20Number%5D
   ```
3. Paste into the QR generator
4. Download as PNG
5. Resize to 160x160px if needed
6. Replace `assets/agenda_request_qr.png`

### 2. Generate Full Flyer PNG

1. Open `assets/flyer.html` in a web browser
2. Press F12 to open developer tools
3. Set viewport to 800x600 (or similar letter aspect ratio)
4. Take a screenshot of the entire flyer
5. Save as `assets/Topock_Agenda_Request_Flyer.png`

### 3. Generate Square Flyer PNG

1. Open `assets/flyer_square.html` in a web browser
2. The HTML is already set to 1080x1080px
3. Take a screenshot of the entire square flyer
4. Save as `assets/Topock_Agenda_Request_Flyer_Square.png`

### 4. Generate PDF Flyer

1. Open `assets/flyer.html` in a web browser
2. Press Ctrl+P (or Cmd+P on Mac)
3. Select "Save as PDF" as destination
4. Save as `assets/Topock_Agenda_Request_Flyer.pdf`

## Alternative: Browser Extensions

For easier asset generation, consider these browser extensions:
- **Full Page Screen Capture** (Chrome) - for PNG generation
- **Print Friendly & PDF** - for PDF generation

## Verification

After generating all assets:
1. Open `index.html` in a browser
2. Verify all download links work
3. Check that the QR code displays correctly
4. Test the mailto functionality

## Notes

- The HTML templates include placeholder text for the QR code
- All text uses proper UTF-8 encoding for § symbols and curly quotes
- The flyer designs are optimized for both print and digital use
- The square version is specifically designed for social media sharing
