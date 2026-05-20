#  Game Reviews App

A modern **game browsing and details web app** built using HTML, CSS, Bootstrap, and JavaScript (ES Modules).
It fetches real-time game data from an external API and displays detailed information for each game.

---

##  Features

*  Browse games by category (MMORPG, Shooter, Sailing, etc.)
*  Dynamic API data fetching using Fetch API
*  Responsive UI with Bootstrap
*  Sticky navigation bar with active state switching
*  Click any game to view full details
*  Loading spinner while fetching data
*  Close details view and return to list

---

##  Technologies Used

* HTML5
* CSS3
* Bootstrap 5
* JavaScript (ES6 Modules)
* Fetch API
* RapidAPI (Free-to-Play Games Database)

---

## 📡 API Used

This project uses:

* Free-to-Play Games Database API
* Base URL:

```
https://free-to-play-games-database.p.rapidapi.com/api/
```

Endpoints:

* `/games?category={category}` → fetch games by category
* `/game?id={id}` → fetch single game details

---

## 📂 Project Structure

```
project/
│
├── index.html
├── css/
│   ├── bootstrap.min.css
│   └── style.css
│
├── js/
│   ├── index.js
│   ├── games.module.js
│   ├── ui.module.js
│   └── details.module.js
│
└── assets/
    └── images/
```

---

## ⚙️ How It Works

### 1. Home Class

* Loads default category (MMORPG)
* Handles category switching
* Fetches games from API
* Shows loading spinner

### 2. UI Class

* Renders games cards dynamically
* Displays game details view

### 3. Details Class

* Fetches single game details
* Shows full game info (description, status, platform, link)
* Handles close button

---

##  Key Concepts Used

* ES6 Modules (`import/export`)
* Async/Await
* DOM Manipulation
* Event Delegation
* API Integration

---

##  Game Card Features

Each card displays:

* Game thumbnail
* Title
* Short description
* Genre
* Platform

---

##  Details Page Features

* Full game image
* Description
* Category
* Platform
* Status (Free)
* External game link

---

## ▶ How to Run

1. Clone or download the project
2. Open `index.html` in browser
3. Make sure internet is enabled (API calls required)
4. Enjoy browsing games 

---

## Notes

* Requires RapidAPI key (already included in code)
* Uses external API, so internet connection is required
* Designed for learning JavaScript modules and API handling

---

##  Author
Ahmed Hany
Built for learning purposes to practice:

* API integration
* Modular JavaScript
* Dynamic UI rendering
