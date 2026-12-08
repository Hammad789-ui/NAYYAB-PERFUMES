# NAYAAB PERFUMES — Beginner-Friendly Website

## Files
- index.html: Homepage
- shop.html: 15 featured products with search and filters
- men.html: Full men's collection (24 products)
- women.html: Full women's collection (24 products)
- about.html: About the brand
- contact.html: Contact form demo
- login.html: Login and registration
- cart.html: Cart, checkout and My Orders
- style.css: Shared styling
- script.js: Product data and website functionality
- images/: Reserved folder for your own downloaded product images

## Run in Visual Studio Code
1. Extract `NAYAAB-PERFUMES.zip`.
2. Open Visual Studio Code.
3. Select File → Open Folder and choose the `NAYAAB-PERFUMES` folder.
4. Install the **Live Server** extension if it is not installed.
5. Right-click `index.html` and choose **Open with Live Server**.
6. Your browser will open the homepage.

## Demo login instructions
1. Open Login / Register.
2. Register using a demo name, email, phone and password (minimum 6 characters).
3. You will be logged in and redirected to the Shop.
4. Add perfumes to cart, open Cart, fill delivery details and place an order.
5. Log out using the navigation bar.

## Important educational note
This is a frontend-only university demo. Account data, including passwords, is stored in browser localStorage in readable form. This is NOT secure authentication and must never be used for a real online store. A real store needs a secure backend, password hashing, server-side validation, HTTPS, and a trusted payment provider.

## Product images
The JavaScript uses remote Unsplash image URLs, so internet access is required for those photos to load. If a URL is unavailable, a placeholder is shown. You can replace the image URLs in `script.js` with your own product photos. The `images` folder is included for that purpose.

## Product count
All 48 names provided in the assignment are included: 24 men's and 24 women's perfumes. The Shop page displays 15 featured items; collection pages show the complete lists.
