# 🚀 High-Performance Bidirectional Virtual Scroll Feed

## 📌 Overview

This project implements a high-performance social media feed capable of handling millions of posts efficiently. It uses **virtual scrolling**, **dynamic height measurement**, and **bidirectional infinite loading** to ensure smooth performance and scalability.

---

## 🎯 Key Features

* ⚡ Virtualized rendering (only visible items in DOM)
* 🔄 Bidirectional infinite scroll (scroll up & down)
* 📏 Dynamic height handling with measurement & caching
* 🧱 Placeholder rendering to prevent layout shifts
* 📍 Scroll position preservation (no jumping)
* 🔗 Cursor-based pagination API
* 🐳 Dockerized full-stack setup

---

## 🏗️ Tech Stack

### Frontend

* React
* @tanstack/react-virtual
* JavaScript (ES6+)
* CSS

### Backend

* Node.js
* Express.js

### DevOps

* Docker
* Docker Compose

---

## 📁 Project Structure

```
virtual-scroll-feed/
│
├── frontend/             # React application
├── api/                  # Mock API server
├── docker-compose.yml    # Multi-container setup
├── .env.example          # Environment variables template
└── README.md             # Project documentation
```

---

## ⚙️ Setup Instructions

### 1. Clone Repository

```
git clone <https://github.com/Prasanna-manepalli/Build-a-High-Performance-Bidirectional-Virtual-Scroll-Feed_23A91A1236>
cd virtual-scroll-feed
```

### 2. Run Application

```
docker-compose up --build
```

---

## 🌐 Access Application

* Frontend → http://localhost:3000
* API → http://localhost:8080

---

## 🔗 API Specification

### Endpoint

```
GET /posts
```

### Query Parameters

| Parameter | Type   | Description              |
| --------- | ------ | ------------------------ |
| limit     | number | Number of posts to fetch |
| cursor    | number | Pagination cursor        |

### Example

```
/posts?limit=20
/posts?limit=20&cursor=50
/posts?limit=20&cursor=-50
```

---

## 🧠 Core Concepts Implemented

### 1. Virtual Scrolling

Only visible items are rendered to improve performance and reduce DOM load.

### 2. Dynamic Height Measurement

* Initial height is estimated
* Actual height is measured using `getBoundingClientRect`
* Heights are cached for efficiency

### 3. Bidirectional Infinite Scroll

* Scroll down → fetch newer posts
* Scroll up → fetch older posts

### 4. Scroll Position Preservation

Maintains scroll position when new items are added to the top by adjusting `scrollTop`.

---

## 🧪 Testing Hooks

Use browser console:

```
window.getLastApiRequest()
window.getPostMeasurements()
```

---

## ⚡ Performance Optimizations

* Limited DOM nodes (≤ 40 elements)
* Height caching to avoid reflows
* Debounced scroll handling
* Efficient cursor-based fetching

---

## 🚧 Challenges & Solutions

| Challenge              | Solution                                   |
| ---------------------- | ------------------------------------------ |
| Dynamic item heights   | Measured after render & cached             |
| Scroll jumping         | Adjusted scrollTop using height difference |
| Large dataset handling | Virtualization                             |
| Frequent scroll events | Optimized event handling                   |



---

## ⭐ Acknowledgements

Inspired by real-world systems like:

* Twitter feed
* Instagram reels
* LinkedIn timeline

---
## ✅ Conclusion
This project demonstrates the design and implementation of a high-performance, scalable feed system capable of handling large datasets efficiently. By leveraging virtual scrolling, dynamic height measurement, and bidirectional infinite loading, the application ensures optimal rendering performance while maintaining a smooth user experience.