# 🌦️ Weather App (React + Redux)

A modern weather application built with **React, Redux Toolkit, and Material UI**, supporting multi-language (Arabic 🇸🇦 / English 🇺🇸) and real-time weather data.

🔗 **Live demo:** https://abdullahbdour.github.io/react-weather-app/

---

## 📌 Features

* 🌡️ Real-time weather data using API
* 🌍 Multi-language support (Arabic / English)
* 🔄 Language toggle with RTL/LTR support
* 📅 Live formatted date using Moment.js
* ⚡ Global state management with Redux Toolkit
* ⏳ Loading indicator while fetching data
* 🎨 Clean UI using Material UI (MUI)

---

## 🛠️ Tech Stack

* ⚛️ React (Vite)
* 🧠 Redux Toolkit
* 🌐 Axios (API requests)
* 🌍 i18next (translations)
* 🕒 Moment.js (date formatting)
* 🎨 Material UI (MUI)
* 💨 TailwindCSS (base styling)

---

## 📂 Project Structure

```
src/
│
├── components/
│   └── WeatherContainer.jsx
│
├── providers/
│   └── Theme.jsx
│
├── store.js
├── weatherApiSlice.js
├── i18n.js
├── App.jsx
└── main.jsx
```

---

## ⚙️ Installation & Setup

Clone the repository:

```bash
git clone https://github.com/AbdullahBdour/react-weather-app.git
cd react-weather-app
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the root directory. `VITE_WEATHER_API_KEY` holds the **full request URL** (including your API key), because the app calls it directly:

```env
VITE_WEATHER_API_KEY=https://api.openweathermap.org/data/2.5/weather?q=Amman&appid=YOUR_API_KEY&units=metric
```

Run the app locally:

```bash
npm run dev
```

---

## 🌐 API Usage

This app uses a weather API (e.g. OpenWeatherMap).

Example API format:

```bash
https://api.openweathermap.org/data/2.5/weather?q=Riyadh&appid=YOUR_API_KEY&units=metric
```

---

## 🌍 Internationalization (i18n)

* Arabic 🇸🇦 (RTL)
* English 🇺🇸 (LTR)

Language can be toggled dynamically from the UI.

---

## 🧠 What I Learned

* Managing async API calls with Redux Toolkit
* Handling loading states and UI feedback
* Implementing multi-language apps (i18next)
* Supporting RTL and LTR layouts dynamically
* Structuring scalable React applications

---

## ⚠️ Important Notes

* Make sure to add your API key in `.env`
* Do NOT upload your `.env` file to GitHub

