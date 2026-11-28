<div align="center">

# 🐾 Pawfect Match
### Swipe into a friendship.

A responsive pet adoption web application featuring a lifestyle compatibility quiz, weighted match percentage scoring, and an interactive Tinder-style swipe interface—built entirely with vanilla HTML, CSS, and JavaScript.

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-e07a7e?style=for-the-badge)](https://nitinkumar-8055.github.io/pawfect-match/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](#)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](#)
[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](#)

</div>

-------

## ✨ Key Features

- **🎯 Lifestyle Compatibility Quiz (`preferences.html`):** Collects user preferences across pet species (`dog`, `cat`, `small`, `bird`, or `any`), daily rhythm (`active`, `walks`, `relaxed`), and living space (`apartment`, `yard`, `family`), persisting selections in `localStorage`.
- **📊 Weighted Match Scoring Algorithm:** Evaluates every pet against saved user preferences to calculate a personalized **Match %** (`40%` base score + `30%` species + `15%` lifestyle + `15%` home) and automatically sorts cards from highest to lowest compatibility.
- **🃏 Tinder-Style Swipe Deck (`swipe.html`):**
  - Supports real-time **desktop mouse dragging** and **mobile touch swiping** using `translateX` and `rotate` CSS transforms.
  - Displays dynamic **LIKE** and **NOPE** stamps as you drag past the threshold, alongside **♥ Like** and **× Skip** action buttons.
- **❤️ Persistent Favourites & Live Filtering (`discover.html`):** Swiping right or saving a pet persists your choices in `localStorage` (`pawfectFavourites`) across sessions, paired with instant keyword search and category filtering.
- **📋 Complete Adoption Flow:** Includes dedicated pet profile pages (`pet-*.html`), a step-by-step adoption guide (`how-it-works.html`), an interactive readiness checklist (`checklist.html`), and a validated contact form (`contact.html`).

---

## 🧠 How the Matching & Swipe Engine Works

| Step | Page | Mechanism |
| :--- | :--- | :--- |
| **1. Capture Preferences** | `preferences.html` | Intercepts form submission, validates selections, and saves JSON data to `localStorage.pawfectPreferences`. |
| **2. Score & Rank** | `swipe.html` | Computes a compatibility score (`40%–100%`) per pet, sorts descending, and reverses the array so the top match renders on top of the `position: absolute` card stack. |
| **3. Drag Physics** | `swipe.html` | Tracks horizontal pointer delta (`currentX = clientX - startX`) via mouse/touch listeners; crossing `±85px` triggers `swipeOut()` fly-out animations and saves likes to `localStorage.pawfectFavourites`. |

---

## 📂 Project Structure

```text
pawfect-match/
├── index.html          # Landing page & featured pets
├── preferences.html    # 3-step lifestyle & home compatibility form
├── swipe.html          # Ranked Tinder-style swipe card stack
├── discover.html       # Searchable & filterable pet directory
├── how-it-works.html   # Step-by-step adoption workflow
├── checklist.html      # Pre-adoption readiness checklist
├── about.html          # Project overview & mission
├── contact.html        # Client-side validated contact form
├── pet-*.html          # Individual pet detail pages (10 pets)
├── style.css           # Global layout, sticky header, flexbox footer & theme
├── app.css             # Stacked card deck, match pills & favourite buttons
├── app.js              # Scoring algorithm, drag/touch physics & localStorage state
└── README.md           # Project documentation

---

## 👥 Team & Contributors

| Name | GitHub Profile |
| :--- | :--- |
| **Nitin Kumar** | [@Nitinkumar-8055](https://github.com/Nitinkumar-8055) |
| **Nishant Sorout** | [@nishant98175](https://github.com/nishant98175) |
| **Manshi Maheshwari** | [@mansi-png](https://github.com/mansi-png) |
| **Mohit Soni** | [@mohitsoni70](https://github.com/mohitsoni70) |
| **Paras Varshney** | — |
