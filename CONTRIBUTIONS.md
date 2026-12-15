# M1. PROPOSAL AND API DESIGN

_Kristine May Garcia_

- Helped in brainstorming the project
- Helped and finished the endpoint list
- Contributed in the features and later list
- Helped in building the M1 idea

_Ethan Pothier_

- Helped brainstorm project
- Helped with feature/later list
- Started endpoint list
- prepared REPO for later work, including /api, /web, and .gitignore

_Autumn Gun-Munro_

- Helped brainstorm project
- Contributed with the features and later list
- Created and added wireframe sketches

# M2. Express REST API

_Kristine May Garcia_

- Added data for favourites
- Added routing
- Added validators
- Added controllers

_Ethan Pothier_

- Prepared /api for API implementation
- Implemented and tested GET/POST/PATCH/DELETE for all user resources, including validation
- Implemented Error handling and request logger
- Assisted with favourites data.
- Initalized api/README.md to be filled out
- Added api/users/ information to README

_Autumn Gun-Munro_

- Integrated the Art Institute of Chicago API
- In memory caching
- Timeout handling
- Artwork data, controllers, router

# M3. Next.js Frontend

_Kristine May Garcia_

- Added favourites and favourite button
- Updated css
- Updated page for displayed artworks
- Updated loading.js
- Updated expanded page display
- Individual video: https://youtu.be/06PfVpiFcD8

_Ethan Pothier_

- Prepared /web for web implementation
- Added basic header for easier development
- Prepped all\* pages for implementation
- Implemented not-found.js
- Helped keep repo and files organized and coherent
- Implemented the login and editing pages
- Individual Video: https://youtu.be/cGmxKRjwUdc

_Autumn Gun-Munro_

- Added image url mapping
- Added searchArtworks route controller

# M4. MongoDB Persistence

_Kristine May Garcia_

- Implemented relationships between User and Favourite models using Mongoose and populate.
- Updated CRUD according to Mongoose
- Mongoose validation errors
- Checked validation errors for forms, ids, nonexisting documents
- Implemented filtering, sorting, and pagination for the Favourite API endpoint
- Added case-insensitive title search
- Implemented pagination with page and limit, with a maximum of 50
- Tested page and limit error validation
- Initiated seed script for favourites

_Ethan Pothier_

- Added MongoDB connection
- Ensured API stops with a message when `MONGODB_URI` is missing
- Added schema validation with models
- Initiated Seed script for users, adjusted seed script for favourites
- Added more favourites data to seed
- Refactored web code to work with MongoDB
- Added filter and sort controls for favourites navigation, shown in new page

# M5. Authentication

_Kristine May Garcia_

- Implemented frontend login and registration with the authentication API
- Updated the header to display the logged-in user's info and provide logout functionality
- Integrated session-based authentication
- Updated the favourite button to handle authenticated users
- Protected edit notes page
- Implemented helmet security
- Implemented rate limiting for registration and login
- Tested rate limiting, authentication responses, and helmet security

_Ethan Pothier_

- Added password field to user models
- Adjusted email user field
- Added user authentication for the backend
- requireAuth, /register, /me, /login, /logout.
- Changed routes to no longer use outdated validation methods
- requireAuth for all favourite creating, editing, and deletion.
- Added checks to ensure the user is allowed to edit or delete a favourite.

_Autumn Gun-Munro_

- Redesigned the frontend with a responsive dark theme, turquoise accents, and updated navigation and buttons
- Improved the login and favourites page layouts
- Updated artwork browsing with live Art Institute of Chicago data, search, and pagination
- Redesigned artwork cards and detail pages to display artwork images and metadata
- Added an image proxy to load artwork images reliably
- Removed placeholder artwork data and switched artwork lookups to the live API
- Tested artwork listing, search, detail, and unknown-artwork response

# M6: Deployment

_Kristine May Garcia_

- Created and configured Vercel project for deploying our Git repository
- Configured the API_ORIGIN variable to point to the deployed Render API
- Troubleshoot and fixed Browse Favourites page, which was still sedning API requests to localhost:4000 instead of the deployes API
- Updated search-favs.js to use relative API endpoints for fetching favourites and artwork details
- Committed and pushed deployment fix to Github, which created a new Vercel deployment
- Verified that Browse Favourites works on Vercel
- Tested API authentication by accessing favourites endpoint while logged out and confirmed that unauthorized requests are rejected
- Verified that session cookie is present on Vercel and both HttpOnly and Secure attributes are enabled
- Tested session persistence by refreshing deployed application and confirming that the user is still logged in
- Tested creating, editing notes, and deleting favourites on the webpage
- Tested account ownership restrictions, meaning that users cannot edit another user's favourites
- Verified searching, sorting and reloading favourites work correctly
- Tested protected page access after logging out and confirmed that users are redirected to login page
- Updated the README.md for m6

_Ethan Pothier_

* Updated api health endpoint to have it check the database
* Implemented a clean shutdown protocol
* Ensured that all requests finish before shutdown, unless they are taking too long
* Ensured the protocol runs on SIGINT and SIGTERM
* Ensured the Vercel build would not be allowed to run without `API_ORIGIN`
* Seeded render database
* Assisted with organising and planning workflow
* Assisted with debugging
* Went through checklist to ensure all necessary M6 features were implemented

_Autumn Gun-Munro_

- Redesigned the home page with a random artwork feature
- Added a full collection random artwork API endpoint and updated the randomizer button
- Applied consistent responsive design for desktop and mobile
- Updated favourites to use the same card grid and card layout as browse
- Improved loading, empty, and error states.
- Fixed header and page spacing issues
- Fixed form validation and pagination layout
- Beyond the checklist: Added toggle for theme change light/dark mode
- API on render
