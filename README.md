# 🎓 JEE Prep Tracker

A premium, progressive web application (PWA) designed to track JEE Main preparation progress, chapter completion, and parse + visualize weekly Narayana test marks. Optimized specifically for **N Sai Varun (ID: 5842146)**.

---

## ✨ Features

### 1. 📊 Overall Exam Readiness Gauge
* Displays an interactive visual progress ring representing overall preparation readiness.
* Breaks down preparation metrics into four crucial pillars:
  * **Concepts:** Basic theoretical understanding.
  * **PYQs:** Past Year Questions practice.
  * **1st Revision:** Complete review pass.
  * **2nd Revision:** Final polish and practice.

### 2. 📚 Comprehensive Chapter Database
* Built-in syllabus for **Physics, Chemistry, and Mathematics** (Class 11 & Class 12).
* Each chapter includes **JEE Main Average Weightage** (typical number of questions asked) to help prioritize topics.
* Interactive search and filtering by Subject, Class (11th/12th), or Completion status.

### 3. 📝 Test Center & Automated PDF Parser
* **Narayana PDF Uploader:** Drag and drop or upload weekly test result PDFs. Powered by `PDF.js` to automatically extract scores, max marks, and batch ranks for student N Sai Varun.
* **Manual Entry:** Add test details manually if the PDF is unavailable.
* **Score History:** View and manage a comprehensive list of all previous test scores.

### 4. 📈 Weekly Marks Trend
* Renders interactive graphs using `Chart.js` to track total score trajectory.
* Displays key statistics including **Last Score**, **Average Score**, and **Best Rank**.

### 5. ⚠️ Mother's Alerts & Recommendations
* An automated suggestion panel that provides preparation alerts and target guidance.
* Triggers updates after 5 or more chapters have been updated.

### 6. 💾 Backup, Restore & Offline Access
* **Full Data Portability:** Export your entire preparation checklist and score history as a JSON file, or restore from a backup.
* **PWA Enabled:** Includes a service worker (`sw.js`) and manifest config (`manifest.json`) for fully offline capabilities. Can be installed directly to the home screen on iOS, Android, or Desktop.

---

## 🛠️ File Structure

* `index.html` - Core UI layout, icons, and modals. Styled with Google Fonts (Outfit & Plus Jakarta Sans).
* `styles.css` - Custom modern CSS styling containing the dark mode design language, glassmorphism, responsive grids, and clean visual indicators.
* `app.js` - Application state management, chapter databases, Chart.js logic, PDF extraction algorithm, and backup/restore controls.
* `sw.js` - Service Worker definition for offline routing and asset caching.
* `manifest.json` - PWA installation metadata and icon configurations.
* `generate_icons.js` - Script to generate the required 192px and 512px icon placeholders.

---

## 🚀 Getting Started

Since this is a client-side web application, you can run it without any complex build steps:

1. **Option A: Just Open**
   Double-click `index.html` in your browser.
   
2. **Option B: Run Local Dev Server**
   If you want fully functional PWA installation and service worker features, run a lightweight local web server in this directory:
   ```bash
   # Using Python 3
   python -m http.server 8000
   
   # Or using Node.js (npx)
   npx serve .
   ```
   Then open `http://localhost:8000` (or the port specified by serve).

---

## 🔒 Data & Privacy
All progress and exam data are saved locally to your browser's `localStorage`. No data is uploaded to external servers. Use the **Backup** button in the header regularly to download copies of your progress.
