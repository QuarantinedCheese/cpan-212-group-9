# Art-Browser
Art-Browser is a full-stack web application for discovering artwork using the Art Institute of Chicago API. It lets users explore randomized artworks on the homepage or browse the gallery, manage a personal favorites list which user can add notes on, and toggle between light and dark mode.


insert 3 screenshots of deployed site here

![homepage](image-1.png)
![favourites page](image.png)
![browse page](image-2.png)

* live web and api urls here (the Vercel production domain; preview and deployment-specific Vercel URLs ask visitors to log in)

Live Web App(Vercel): https://cpan-212-group-9.vercel.app
Live API (Render): https://cpan-212-group-9.onrender.com

* members and what each built
* the tech stack
* the test account

Username: testaccount
Email: testaccount@gmail.com
Password: testaccount123

* presentation video link
* known problems (if any)
* ai use section (if needed)

Group #9
* Ethan Pothier - QuarantinedCheese
* Kristine May Garcia - kristinemayg-lgtm
* Autumn Gun-Munro - bloodleafpuddle


# Running steps

## 1. Server Prep
To have both API server and web server running together, first make sure that both the `/web` and `/api` have their respective `.env` files. 

If the file is blank, copy the contents of the `.example.env` to get the default parameters. Next, make sure that the web's `API_ORIGIN` port matches the API's `PORT` variable. 

By default, the API port is `4000`. The web API `API_ORIGIN` is `http://localhost:4000` by default.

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

# Beyond The Checklist
* a toggle for light/dark mode by Autumn
