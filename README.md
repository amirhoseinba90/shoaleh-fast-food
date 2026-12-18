# 🔥 Shoaleh | Fast Food Restaurant Website

A modern, responsive, Persian RTL fast food website with an interactive menu, cart drawer, combo deals, and checkout flow. Built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript (ES6+)**. No frameworks and no build tools.

🔗 **Live Demo:** [View Live Site](https://amirhoseinba90.github.io/shoaleh-fast-food/)

---

## ✨ Features

- **Animated Hero:** Morphing gradient blob, floating food image, and animated stat counters.
- **Interactive Menu:** 12 items across 5 categories, with tab filtering and debounced live search.
- **Favorites:** Mark dishes as favorites, saved in `localStorage`.
- **Combo Deals:** Discount cards with automatic percentage calculation.
- **Slide-over Cart:** Quantity controls, subtotal, delivery fee, and a free delivery threshold hint.
- **Checkout Modal:** Native `<dialog>` with form validation (Iranian mobile format), payment method choice, tracking code, and delivery ETA.
- **Reviews Slider:** Auto-playing testimonial carousel with dot navigation that pauses on hover.
- **Live Open/Closed Status:** Based on the restaurant's opening hours.
- **Smooth UX:** Sticky glass header, scroll spy, scroll-reveal animations, toast notifications, and image fallbacks.
- **Accessible & Responsive:** Skip link, ARIA attributes, keyboard support (Esc closes the cart), mobile menu, and `prefers-reduced-motion` support.

---

## 🛠️ Tech Stack

- **HTML5:** Semantic sections, `<dialog>`, RTL layout
- **CSS3:** Custom properties, Grid, Flexbox, keyframe animations, `backdrop-filter`
- **JavaScript (ES6+):** Event delegation, `IntersectionObserver`, `localStorage`, `FormData`
- **Font:** [Vazirmatn](https://github.com/rastikerdar/vazirmatn)
- **Images:** [Unsplash](https://unsplash.com)

---

## 📂 Project Structure

```text
shoaleh-fast-food/
├── index.html      # Page markup, cart drawer and checkout modal
├── css/
│   └── style.css   # Design tokens, layout, animations, responsive rules
└── js/
    ├── data.js     # Menu items, combos, reviews and settings
    └── app.js      # Menu, cart, checkout, slider and UI interactions
```

---

## 🚀 Getting Started

```bash
git clone https://github.com/amirhoseinba90/shoaleh-fast-food.git
cd shoaleh-fast-food
```

Open `index.html` in your browser. No installation is needed.

---

## ⚠️ Notes

This is a front-end practice project. Orders and payments are simulated, and no real data is sent anywhere.

## 👨‍💻 Author

**Amirhosein Baghjari**
