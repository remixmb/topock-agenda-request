# Topock – Request Agenda Item

A simple, mobile-first tool that makes it extremely easy for Topock community members to email the school district and request adding topics to the Governing Board agenda.

**Note**: This is an evergreen tool designed to work for any upcoming meeting, not tied to a specific date.

## 🎯 **Purpose**

This tool simplifies the process for Topock, Arizona residents to exercise their rights under Arizona law to request agenda items for public meetings. No complex downloads or assets needed - just straightforward email functionality.

## ✨ **Features**

- **One-click email**: Pre-filled mailto link with all six district officials
- **Editable template**: Pre-filled for consolidation discussions but fully customizable for any agenda topic
- **Copy tools**: Buttons to copy email template and address list
- **Mobile-first design**: Optimized for phones and tablets
- **Legal compliance**: References to Arizona Open Meeting Law (A.R.S. § 38-431.02) and consolidation statute (A.R.S. § 15-459)
- **Privacy-focused**: All data stays on your device - nothing is stored or transmitted
- **No external dependencies**: Pure HTML, CSS, and vanilla JavaScript

## 📅 **Meeting Information**

- **District**: Topock Elementary School District #12 (Topock, Arizona)
- **Location**: 5083 Tule Dr, Topock, AZ 86436
- **Phone**: (928) 768-3344
- **Officials**: Superintendent, Board President, Board Members, Business Manager, School Contact
- **Check**: Visit the [district website](https://www.topockazschool.com) for upcoming meeting dates and times

## 🚀 **Deployment on GitHub Pages**

### Quick Setup

1. **Push to GitHub**: Upload this repository to your GitHub account
2. **Enable Pages**: Go to repository Settings → Pages
3. **Source**: Select "Deploy from a branch"
4. **Branch**: Choose `main` (or `master`) and select root folder (`/`)
5. **Save**: Click Save to deploy

### What You Get

- **Live URL**: `https://yourusername.github.io/topock-agenda-request/`
- **Mobile-optimized**: Works perfectly on phones, tablets, and desktop
- **Zero maintenance**: No build process or dependencies to manage

## 📱 **Mobile-First Design**

The tool is designed with mobile users in mind:

- **Large touch targets**: 56px minimum button height
- **Responsive layout**: Adapts to all screen sizes
- **Optimized typography**: Readable on small screens
- **Touch-friendly interface**: Easy to use on phones

## 🔧 **Technical Details**

- **No external dependencies**: Pure HTML, CSS, and vanilla JavaScript
- **UTF-8 encoding**: Properly renders § symbols and special characters
- **Accessibility**: ARIA labels, focus indicators, and screen reader support
- **Performance**: Lightweight and fast loading

## 📁 **File Structure**

```
topock-agenda-request/
├── index.html                    # Main landing page (with embedded CSS)
├── README.md                     # This file
├── .gitignore                    # Git ignore rules
├── DEPLOYMENT.md                 # Deployment verification checklist
├── archive/                      # Historical versions
│   ├── README.md                # Archive documentation
│   └── index-august-21-2024.html # Original version for August 21, 2024 meeting
└── assets/                       # Asset templates (not required for deployment)
    ├── flyer.html               # HTML template for generating flyers
    ├── flyer_square.html        # HTML template for square flyers
    └── [other asset files]      # Placeholder files with instructions
```

## 📧 **How It Works**

1. **Resident visits the page** on their phone or computer
2. **Fills in personal information** (name, address, phone) which auto-populates the template
3. **Reviews and edits the template** - pre-filled for consolidation but customizable for any topic
4. **Clicks "Send Pre-Filled Email"** to open their email app with everything ready
5. **Clicks send** in their email app
6. **Board receives request** to add the topic to the meeting agenda

## 🎨 **Design Philosophy**

- **Simple**: Focus on one task - requesting agenda items
- **Fast**: No unnecessary downloads or complex features
- **Accessible**: Works for all residents regardless of technical skill
- **Mobile**: Optimized for the devices most residents use

## 📋 **Legal Framework**

This tool helps residents exercise their rights under:

- **A.R.S. § 38-431.02**: Arizona Open Meeting Law - agenda items must be listed to be discussed/acted on
- **A.R.S. § 15-459**: Consolidation statute - allows school district consolidation

## 🌟 **Community Impact**

By simplifying the process, this tool helps:
- **Increase participation** in local government
- **Ensure transparency** in school board decisions
- **Empower residents** to exercise their legal rights
- **Build community engagement** around important issues

## 🗄️ **Archive**

This tool is now evergreen and works for any upcoming meeting. Historical versions targeting specific meeting dates are preserved in the `archive/` directory for reference. See `archive/README.md` for details.

---

*This tool is designed for the Topock community to easily exercise their rights under Arizona law to request agenda items for public meetings.*
