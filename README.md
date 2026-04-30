# Suitcase E-shop

Suitcase E-shop is a fully responsive, multi-page online store built with HTML, Sass and TypeScript.  
The project is based on a provided Figma design template and uses local JSON data as the source for products.

The application does not use JavaScript frameworks such as React, Angular or Vue, and does not use CSS frameworks such as Bootstrap.

## Features

### General

- Fully responsive multi-page layout
- Sticky header visible while scrolling
- Reusable Sass components, variables and mixins
- Product data loaded from local JSON
- Cart data stored in LocalStorage
- Real-time cart counter
- Mobile navigation with hamburger menu
- Login modal with validation
- Show/hide password toggle
- Responsive images and layouts
- No page reloads for filtering, sorting, pagination and form validation

## Pages

### Homepage

- Hero and promotional sections based on the Figma design
- Travel Suitcases slider
- Hover effects on slider images
- Selected Products loaded from local JSON
- New Products Arrival loaded from local JSON
- Add to Cart functionality
- Product cards linking to the Product Details page

### Catalog Page

- Products loaded from local JSON
- Filtering by:
  - category
  - color
  - size
  - sales status
- Sorting by:
  - price ascending
  - price descending
  - popularity
  - rating
- Product search by name
- Product not found notification
- Pagination with previous and next buttons
- Dynamic results counter
- Random Top Best Sets section
- Reset filters functionality

### Product Details Page

- Dynamic product data loaded from local JSON
- Product name, image, price and rating updated based on selected product
- Quantity selector with minimum value of 1
- Add to Cart functionality
- Review tab with form validation
- Success and error messages without page reload
- You May Also Like section with random products

### About Us Page

- Company information section
- Team/member sections based on the design
- See All Models button linking to the Catalog page

### Contact Us Page

- Contact form
- Real-time email validation
- Required fields validation
- Success and error messages without page reload

### Cart Page

- Products loaded from LocalStorage
- Quantity update with plus/minus controls
- Remove single item functionality
- Clear cart functionality
- Checkout functionality
- Automatic total price recalculation
- 10% discount applied when the total product sum exceeds $3,000
- Empty cart message
- Header cart counter updates after every cart change

## Technologies

- HTML5
- Sass / SCSS
- TypeScript
- LocalStorage
- JSON
- ESLint
- Stylelint

## Prerequisites

Before running the project, make sure you have installed:

- Node.js
- npm

## Installation

Install project dependencies:

```bash
npm install
```

## Running the Project

Start the development server and compile project files:

```bash
npm run dev
```

This command compiles Sass and TypeScript files and launches the project locally.


## Checklist 

Completed checklist with score of 64 out of 64.