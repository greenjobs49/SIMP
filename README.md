# Solar Is My Passion (MERN starter)

Needs Node.js 20.9+ and MongoDB running locally.

## Backend (terminal 1)
    cd backend
    npm install
    copy .env.example .env      (then edit it)
    npm run migrate             (LocalWP site must be running)
    npm run seed:admin
    npm run dev

## Frontend (terminal 2)
    cd frontend
    npm install
    copy .env.example .env.local
    npm run dev                 (open http://localhost:3000)

## Still to build
Blog editor screens, ads UI, SEO dashboard, image upload to S3, Elementor page
rebuilds, redirects, sitemap, enquiry form, checkout button, unsubscribe.

## Before launch
Images in migrated posts still point to the live /wp-content/uploads. Copy them
to S3 and keep those URLs working, or they will break when DNS changes.
Point the Razorpay webhook at /api/payments/webhook/ (keep the last slash).
