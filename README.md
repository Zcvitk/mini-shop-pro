# Mini Shop

![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4-38B2AC?logo=tailwind-css)
![Supabase](https://img.shields.io/badge/Supabase-Backend-3ECF8E?logo=supabase)
![Netlify](https://img.shields.io/badge/Netlify-Deployed-00C7B7?logo=netlify)

Mini Shop is a full-stack e-commerce application built with Next.js, Supabase and Tailwind CSS.

The application allows users to browse products, filter and search by category, manage a shopping cart and wishlist, place demo orders, and write reviews for purchased products. It was developed as a portfolio project to strengthen my full-stack development skills and gain hands-on experience building a complete e-commerce application with user authentication, database relationships, and a responsive interface.

**Live Demo:** https://mini-shop-pro.netlify.app/

---

## Features

- User authentication (Register / Login)
- Product catalog with category filtering
- Real-time product search
- Product sorting and pagination
- Product image gallery
- Shopping cart with quantity management
- Wishlist
- Demo checkout workflow and order creation
- Order history and order details
- Verified purchase reviews (only purchased products can be reviewed)
- Edit and delete personal reviews
- User profile dashboard
- Responsive design
- Toast notifications for user feedback

---

## Tech Stack

### Frontend

- Next.js 16
- React
- Tailwind CSS

### Backend

- Supabase

### Libraries

- React Hot Toast

### Deployment

- Netlify

---

## Screenshots

### Home

![Home](./screenshots/home.png)

### Products

![Products](./screenshots/products.png)

### Product Details

![Product Details](./screenshots/product-details.png)

### Authentication

![Authentication](./screenshots/login-register.png)

### Profile Dashboard

![Profile](./screenshots/my-profile.png)

### Wishlist

![Wishlist](./screenshots/my-wishlist.png)

### Orders

![Orders](./screenshots/my-orders.png)

### Reviews

![Reviews](./screenshots/my-reviews.png)

---

## Installation

1. Clone the repository

```bash
git clone https://github.com/Zcvitk/mini-shop-pro.git
```

2. Navigate to the project directory

```bash
cd mini-shop-pro
```

3. Install dependencies

```bash
npm install
```

4. Create a `.env.local` file and add your Supabase credentials

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
```

5. Start the development server

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:3000`.

---

## Future Improvements

- Integrate Stripe for real payment processing
- Build an admin dashboard for managing products, orders and users
- Add email notifications for order confirmation
- Allow users to upload profile pictures
- Add discount codes and promotional campaigns
- Improve accessibility (WCAG compliance)
- Add internationalization (multi-language support)

---

## Author

**Željko Cvitković**

- GitHub: https://github.com/Zcvitk
- LinkedIn: https://www.linkedin.com/in/željko-c-693832182
