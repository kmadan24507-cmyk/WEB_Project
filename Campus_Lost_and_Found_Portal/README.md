# Campus Lost and Found Portal

A beginner-friendly full-stack project based on the supplied Web Technology syllabus and the Campus Lost and Found Portal project brief.

## Technologies used

- HTML5: semantic page structure and forms
- CSS3: selectors, box model, Flexbox, Grid, media queries and responsive design
- JavaScript ES6+: variables, functions, arrays, objects, modules, DOM manipulation, events, Fetch API, Promises and async/await
- Node.js and Express.js: server, routes and middleware
- MongoDB with Mongoose: database connection and CRUD operations
- Postman: API testing

No React, Vue, Angular, TypeScript, or other front-end framework is used.

## Project features

1. Home page with recently reported items
2. Registration, login and logout
3. Lost and found report form
4. Keyword, category, location and listing-type filters
5. Date sorting (additional feature)
6. Submit and review claims
7. Personal dashboard for reports and claims
8. Admin summary dashboard
9. Ten sample item records
10. REST API routes

The optional item image is entered as an image URL. This keeps the project within the listed HTML, CSS, JavaScript, Express and database topics without adding a file-upload library.

## Folder structure

```text
Campus_Lost_and_Found_Portal/
|-- config/
|   |-- db.js
|-- middleware/
|   |-- auth.js
|-- models/
|   |-- User.js
|   |-- Item.js
|   |-- Claim.js
|-- routes/
|   |-- authRoutes.js
|   |-- itemRoutes.js
|   |-- claimRoutes.js
|   |-- adminRoutes.js
|-- public/
|   |-- index.html
|   |-- css/style.css
|   |-- js/
|       |-- api.js
|       |-- main.js
|       |-- items.js
|       |-- auth.js
|       |-- report.js
|       |-- dashboard.js
|       |-- admin.js
|-- .env.example
|-- .gitignore
|-- package.json
|-- seed.js
|-- server.js
|-- README.md
```

## Requirements before running

Install:
- Node.js (LTS version)
- MongoDB Community Server, or create a MongoDB Atlas database
- Postman (for API testing)

## Setup steps

1. Extract the ZIP file.
2. Open the project folder in VS Code.
3. Open a terminal in this folder.
4. Run:

```bash
npm install
```

5. Copy `.env.example` and rename the copy to `.env`.
6. Keep the local MongoDB URL in `.env` if MongoDB is running on your computer. If using Atlas, put your Atlas connection string in `MONGODB_URI`.
7. Change `SESSION_SECRET` to a long random value.
8. Add sample records:

```bash
npm run seed
```

9. Start the project:

```bash
npm start
```

10. Open `http://localhost:3000` in your browser.

## Create an admin account

For safety, public registration always creates a normal user account.

To make an account an admin:
1. Register through the website.
2. Open MongoDB Compass and connect to the same database.
3. Open the `users` collection.
4. Find your user document using your email.
5. Change the `role` value from `user` to `admin`.
6. Log out and log in again.

The Admin Dashboard will then be available to that account.

## Sample account

The seed script creates this sample user if it does not already exist:

- Email: `sample@campus.com`
- Password: `sample123`

Use this only for local testing. Do not use the sample password for a real account.

## API routes for Postman

Use `http://localhost:3000` as the base URL. For routes requiring login, first register or log in using Postman and keep the session cookie.

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api` | Check API |
| POST | `/api/auth/register` | Register user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/logout` | Logout |
| GET | `/api/auth/me` | Current login |
| GET | `/api/items` | Get and search items |
| POST | `/api/items` | Create item (login required) |
| PUT | `/api/items/:id` | Update your item |
| DELETE | `/api/items/:id` | Delete your item |
| POST | `/api/claims` | Submit claim (login required) |
| GET | `/api/claims/mine` | View your claims |
| PUT | `/api/claims/:id` | Item owner approves/rejects claim |
| GET | `/api/auth/dashboard` | User dashboard |
| GET | `/api/admin/summary` | Admin statistics |
| GET | `/api/admin/items` | Admin views all items |
| GET | `/api/admin/claims` | Admin views all claims |
| PUT | `/api/admin/items/:id/status` | Admin updates item status |

### Example JSON for Postman

Register:

```json
{
  "name": "Test Student",
  "email": "student@example.com",
  "password": "student123"
}
```

Login:

```json
{
  "email": "student@example.com",
  "password": "student123"
}
```

Create item:

```json
{
  "itemName": "Black Bag",
  "category": "Accessories",
  "description": "A black bag lost near the library.",
  "location": "Library",
  "itemDate": "2026-11-28",
  "listingType": "lost",
  "imageUrl": ""
}
```

Submit claim:

```json
{
  "itemId": "PASTE_ITEM_ID_HERE",
  "message": "The bag has my notebook and name tag."
}
```

Approve or reject claim:

```json
{
  "status": "approved"
}
```

## Minimum eight Postman test cases

1. Register with valid details: expect 201.
2. Register with missing details: expect 400.
3. Login with correct details: expect 200.
4. Login with wrong password: expect 400.
5. Get all items: expect 200.
6. Create an item without login: expect 401.
7. Create an item after login with valid details: expect 201.
8. Submit a claim with a valid item ID: expect 201.
9. Update a claim as someone other than the item owner: expect 403.
10. Open admin summary as a normal user: expect 403.

For session-based routes, use the same Postman session/cookie after login.

## Important notes

- This is a starter implementation. Run and test it locally before submission.
- Use your own project screenshots and your own GitHub repository.
- The project brief requires deployment, a report in the prescribed university format, Postman evidence and an individual viva. Those need to be completed separately.
- Do not claim that deployment or Postman testing is complete until you have done it.
- Understand the code and disclose AI assistance according to your instructor's instructions.
