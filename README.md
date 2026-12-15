# Art-Browser
Art-Browser is a full-stack web application for discovering artwork using the Art Institute of Chicago API. It lets users explore randomized artworks on the homepage or browse the gallery, manage a personal favorites list which user can add notes on, and toggle between light and dark mode.


![homepage](image-1.png)
![favourites page](image.png)
![browse page](image-2.png)


### Live Page:
[Live Web App(Vercel)](https://cpan-212-group-9.vercel.app)\
[Live API (Render)](https://cpan-212-group-9.onrender.com)

### The Team, Group 9:
* Ethan Pothier - QuarantinedCheese
  * Mainly responsible for repo organisation, group organisation, and initialising milestones.
  * Built the foundations of the User and Favourites model
  * Built the layout of the API to ensure consistency
* Kristine May Garcia - kristinemayg-lgtm
  * Setup and deployed the live Vercel app
  * Implemented the base Favourites API handling
  * Refactored API codebase to work with Mongoose with pagination, filters, and searching
* Autumn Gun-Munro - bloodleafpuddle
  * Built the Art Institute of Chicago API integration, caching, timeouts, and image proxy
  * Implemented artwork search, pagination, detail views, and the random artwork feature
  * Designed the responsive web layout, styling, dark/light theme toggle, and loading/error states
  * Setup and deployed the live Render API

### Tech Stack:

API:
* Express to manage routing, and other important boilerplates
* Helmet for security
* Atlas Mongoose to store database and for efficient queries
* bcyrptjs for hashing passwords

Web:
* React serves the foundation of the website
* Next.js is the built-in framework used by React

### Test Account:
Username: testaccount\
Email: testaccount@gmail.com\
Password: testaccount123 

### Presentation
[M6 Presentation](https://youtu.be/KEkLIiq8Xzs)

### Known Problems
Artwork data availability - artworks may be missing from the API\
API unavalability - Some features may not load if API is unavailable\
After logging in, a page may still request the user log in, and a refresh or complete reset of the site may have to occur

### Beyond The Checklist
A light/dark mode toggle made by Autumn

# Running steps

## 1. Server Prep
To have both API server and web server running together, first make sure that both the `/web` and `/api` have their respective `.env` files. 

If the file is blank, copy the contents of the `.example.env` to get the default parameters. Next, make sure that the web's `API_ORIGIN` port matches the API's `PORT` variable. 

By default, the API `PORT` is `4000`. The web API `API_ORIGIN` is `http://localhost:4000` by default. Lastly, make sure the `SESSION_SECRET` variable is set, preferrably to a long, random string. You can get this string by running `node -e "console.log(crypto.randomBytes(32).toString('base64'))"`.

## 2. MongoDB setup
If you have access to both our database username, and our password, then, in `/api`, replace `<db_username>` with the username, and `<db_password>` with the password. 

If you do not have access to our database, you can create your own database collection and replace the full URI in the `.env` with your own.

If using another database, run `npm run seed` to fill out data.

## 3. Run Servers
Navigate to the respective /api or /web for each. 
Use `npm run dev` to run the API and WEB server. Make sure to leave the terminal open for both servers. 

If any issues persist, double check environment variables. 

# M3 Walkthrough
https://youtu.be/hnUw5Ov5w4M


