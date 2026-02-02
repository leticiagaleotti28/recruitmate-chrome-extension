![Chrome Extension](https://img.shields.io/badge/Chrome-Extension-blue)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-green)
![JavaScript](https://img.shields.io/badge/JavaScript-Vanilla-yellow)
![Status](https://img.shields.io/badge/Status-Completed-success)

# 🚀 RecruitMate — Chrome Extension for Job Tracking

RecruitMate is a Chrome Extension designed to help developers and professionals organize job opportunities directly from LinkedIn in a fast, simple and efficient way.

The extension allows users to extract job information directly from job listings pages and save them locally, creating a personal job tracking system without leaving the browser.

---

## ✨ Features

- 📌 Save job opportunities directly from LinkedIn pages
- 🧠 Automatic extraction of job title, company and job URL
- 💾 Persistent local storage using Chrome Storage API
- 🧩 Clean and intuitive popup interface
- ⚡ Built with Manifest V3 (latest Chrome Extension standard)

---

## 🛠️ Technologies Used

- JavaScript (Vanilla)
- Chrome Extensions API
- Manifest V3
- HTML5 & CSS3
- Content Scripts & Service Workers

---

## 🧠 Architecture Overview

- **Content Script:** Responsible for extracting job data from LinkedIn pages.
- **Background (Service Worker):** Handles communication and Chrome APIs.
- **Popup Interface:** Displays saved jobs and allows user interaction.
- **Chrome Storage API:** Ensures persistent data storage.

---

## 📦 How to Install (Development Mode)

1. Clone the repository:
   ```bash
   git clone https://github.com/SEU_USUARIO/recruitmate-extension.git
