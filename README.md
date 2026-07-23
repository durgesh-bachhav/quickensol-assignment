# 🛒 E-Commerce Client Application

## React Developer Practical Assignment

**Role:** React Developer  
**Application ID:** QS113E6552  

---

# 📌 Project Overview

This project is a React-based E-Commerce Client Application developed as part of the React Developer practical assignment.

The goal of this project is to demonstrate:

- React component development skills
- Reusable component architecture
- Custom React hooks implementation
- API integration
- State management
- Responsive UI development
- Clean and scalable frontend architecture

The application provides a product listing interface where users can browse products and filter them by category.

---

# 🎯 Assignment Requirements

The assignment consists of four major tasks:

## Task 1: Product Listing Component With Category Filter

## Task 2: Reusable Button Component With Variants

## Task 3: Custom React Hook For API Data Fetching

## Task 4: Share GitHub Profile / Live Project Link

---

# 🚀 Features

## Product Management

The application displays products with:

- Product image
- Product title
- Product category
- Product description
- Product price
- Product rating


## Category Filtering

Users can filter products based on category.

Available filters:

- All Products
- Electronics
- Jewelery
- Men's Clothing
- Women's Clothing


Example:

```

User selects:

Category: Electronics

Application displays:

Only electronics products

```

---

# 🖥️ Application Screens

## Home / Product Listing Page

The main page contains:

- Header
- Category filter section
- Product cards grid
- Product information
- Action buttons


UI Structure:

```

---

```
           E-Commerce Store
```

---

Category Filter:

[All] [Electronics] [Clothing] [Jewellery]

---

Product Grid

+-------------+   +-------------+
| Product     |   | Product     |
| Image       |   | Image       |
| Name        |   | Name        |
| Price       |   | Price       |
| Button      |   | Button      |
+-------------+   +-------------+

---

```

---

# 🛠️ Technology Stack

## Frontend

- React.js
- JavaScript / TypeScript
- HTML5
- CSS3
- Tailwind CSS
- React Hooks


## API

Fake Store API

```

[https://fakestoreapi.com/products](https://fakestoreapi.com/products)

```

API provides:

- Product details
- Categories
- Images
- Prices
- Ratings


---

# 📂 Project Structure

```

ecommerce-react-app

src
│
├── components
│   │
│   ├── Button
│   │   └── Button.tsx
│   │
│   ├── ProductCard
│   │   └── ProductCard.tsx
│   │
│   └── CategoryFilter
│       └── CategoryFilter.tsx
│
├── hooks
│   │
│   └── useFetch.ts
│
├── pages
│   │
│   └── Products.tsx
│
├── services
│   │
│   └── api.ts
│
├── App.tsx
│
├── main.tsx
│
└── index.css

package.json
README.md

````

---

# 📋 Task 1: Product Listing Component

## Requirement

Create a reusable product listing component that fetches and displays products.

The component should:

- Fetch product data from API
- Display products dynamically
- Show product details
- Allow filtering by category


---

# Product Data Structure

Example:

```javascript
{
 id: 1,
 title: "Wireless Headphone",
 price: 2999,
 category: "electronics",
 image: "image-url",
 rating: {
    rate: 4.5
 }
}
````

---

# Product Card Component

Each product should be displayed using a reusable component.

Example:

```jsx
<ProductCard
 title="Laptop"
 price="50000"
 image="product-image"
/>
```

---

# Filtering Logic

The category filter should update products dynamically.

Example:

```javascript
const filteredProducts =
products.filter(
 product =>
 product.category === selectedCategory
)
```

---

# Expected Behaviour

### Default

Show all products.

```
Selected Category:

All

Result:

All Products
```

### Category Selected

Example:

```
Selected Category:

Electronics


Result:

Only electronics products
```

---

# 📋 Task 2: Reusable Button Component

## Requirement

Create a reusable Button component that supports different styles using variants.

Component:

```jsx
<Button />
```

---

# Button Variants

## Primary Button

Used for important actions.

Example:

```jsx
<Button variant="primary">
 Buy Now
</Button>
```

---

## Secondary Button

Used for secondary actions.

Example:

```jsx
<Button variant="secondary">
 View Details
</Button>
```

---

## Danger Button

Used for destructive actions.

Example:

```jsx
<Button variant="danger">
 Delete
</Button>
```

---

# Button Props

The component should support:

| Prop      | Description    |
| --------- | -------------- |
| variant   | Button style   |
| children  | Button text    |
| onClick   | Click handler  |
| disabled  | Disable state  |
| type      | Button type    |
| className | Custom styling |

Example:

```jsx
<Button
 variant="primary"
 onClick={handleBuy}
>
 Purchase
</Button>
```

---

# 📋 Task 3: Custom React Hook

## Requirement

Create a reusable custom hook for fetching API data.

Hook Name:

```
useFetch()
```

---

# Purpose

The hook should handle:

* API request
* Loading state
* Error handling
* Response data

---

# Hook Usage Example

```javascript
const {
 data,
 loading,
 error
}=useFetch(
"https://fakestoreapi.com/products"
)
```

---

# Expected States

## Loading State

Before API response:

```
Loading products...
```

## Success State

Display product list.

## Error State

Show error message:

```
Failed to fetch products
```

---

# useFetch Implementation Flow

```
Component
    |
    |
    v
useFetch Hook
    |
    |
    v
API Request
    |
    |
    +-------------+
    |             |
 Success       Error
    |             |
    v             v
 Data          Error Message

```

---

# API Service Layer

API calls should be separated.

Example:

```
services/api.js
```

Example:

```javascript
export const getProducts = async()=>{

const response =
await fetch(
"https://fakestoreapi.com/products"
)

return response.json()

}
```

---

# 📋 Task 4: Project Links

## GitHub Repository

```
https://github.com/yourusername/ecommerce-react-app
```

## Live Demo

```
https://your-project.vercel.app
```

---

# 🎨 UI/UX Requirements

The application should have:

## Responsive Design

Support:

* Desktop
* Tablet
* Mobile

## Design Requirements

* Clean layout
* Proper spacing
* Modern cards
* Good typography
* Consistent colors
* Smooth interactions

---

# ⭐ Optional Enhancements

Additional features that improve the project:

## Search Feature

Search products by name.

Example:

```
Search:

Laptop

Result:

Laptop products
```

---

## Product Sorting

Sorting options:

* Price Low → High
* Price High → Low

---

## Pagination

Load products page by page.

---

## Dark Mode

Add theme switching functionality.

---

## Animations

Use:

* Framer Motion
* CSS animations

---

# ⚙️ Installation Guide

## Clone Repository

```bash
git clone https://github.com/yourusername/ecommerce-react-app.git
```

## Install Dependencies

```bash
npm install
```

## Run Development Server

```bash
npm run dev
```

Application runs on:

```
http://localhost:5173
```

---

# 🧪 Testing Checklist

Before submission verify:

## Product Listing

✅ Products are displayed
✅ API data loads correctly
✅ Product cards are reusable
✅ Category filtering works

## Button Component

✅ Primary variant works
✅ Secondary variant works
✅ Danger variant works

## Custom Hook

✅ API fetching works
✅ Loading handled
✅ Errors handled

## UI

✅ Responsive design
✅ Clean interface
✅ Good user experience

---

# 📊 Evaluation Criteria

| Category              | Description                         |
| --------------------- | ----------------------------------- |
| React Fundamentals    | Hooks, components, state management |
| Code Quality          | Clean and maintainable code         |
| Component Reusability | Proper reusable architecture        |
| UI Design             | Responsive and modern UI            |
| API Handling          | Proper data fetching                |
| User Experience       | Smooth interaction                  |

---

# 👨‍💻 Developer

**Name:** Durgesh Bachhav

**Role:** Full Stack Developer / React Developer

**Portfolio:**

```
https://durgeshbachhav.vercel.app/
```

---

# Conclusion

This project demonstrates practical React development skills by implementing:

* Dynamic product listing
* Category filtering
* Reusable UI components
* Custom hooks
* API integration
* Responsive frontend design

The application follows modern React development practices and scalable component architecture.
