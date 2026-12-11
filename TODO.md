# TODO list

When choosing to work on an item, please add your name next to it so that the others know you are working on it.\
When an item is completed, remove it from the list, or add it to the completed section.\
If there is something you know needs to be done, and it is not on the list, please add it with as many details as you can.

Eg:
* Example item. - Ethan
  * Blah blah blah.

## General
Non-milestone specific items, anything that isn't really required, but should be done

* Proper CSS styling
  * Browse Page - Needs similar cards to browse page
  * Notes Editing Page
* 

## M6
Initialised based on the M6 checklist [in the docs](https://docs.dorzairi.com/docs/3dbba291-e3c7-4289-a0a6-a3d2d19fb881/).

* API on Render.
  * The Express API runs as a Render free web service.
  * Environment variables are set in Render, not in code.
  * The app sets `trust proxy` to 1, with `app.set('trust proxy', 1)` or from an environment variable set to `1` on Render (Week 13, section 3.4), and session cookies are `secure`.
  * `api/package.json` pins Node with an upper bound, `"engines": { "node": "24.x" }`, as Render recommends (Week 13 shows why).
* Database on Atlas.
  * A free Atlas cluster, with a database user used only by this app.
  * Network access allows your Render service.
  * If you use 0.0.0.0/0, the README explains the risk and what still protects the database.
  * Sample data is loaded.
* Web on Vercel.
  * The Next.js app runs on Vercel Hobby, with its API environment variable set to your Render URL so the /api rewrites reach the deployed API.
* It works live.
  * On your live Vercel URL, a visitor can register, log in, create, edit and delete their own item, can't change someone else's item, can use the filter, sort and paging, sees the external API data, and can log out. (Render's free plan sleeps when idle, so I allow up to 2 minutes for the first request.)
* Test account.
  * The README gives the email and password of a test account that already owns some items.
  * Use a password that isn't used anywhere else.
* README.
  * At the repo root: app name and a short description
  * live web and API URLs (the Vercel production domain; preview and deployment-specific Vercel URLs ask visitors to log in)
  * members and what each built
  * the tech stack
  * how to run it locally (both apps, environment variables for each, the seed command)
  * the test account
  * the presentation video link, known problems
  * and the AI use section.
* Presentation video.
  * One video, 5 to 8 minutes, recorded on the deployed app and uploaded to YouTube as unlisted.
  * Every member speaks.
  * The link goes in the README and in your Blackboard submission
  * It has to open without asking the viewer for access: check it in a private browser window.
  * Four parts: the problem and who the app is for (under a minute), the main flow from item 4 running on your deployed site and not on localhost, one technical problem your group ran into and how you solved it, and what you'd build next.
* Individual walkthrough, in the video. Each member takes a turn, opens a piece of code they wrote and explains it, as described in section 5.
* CONTRIBUTIONS.md has an M6 section.
* Worth showing. The app looks and feels finished, not like a class exercise:
  * A designed UI.
    * One consistent look across every page (colours, spacing, buttons, forms)
    * every page works on a phone-width screen (about 390 px wide) without sideways scrolling.
    * Every list and form shows a loading state, an empty state ("No items yet") and a readable error message instead of a blank page.
  * A portfolio README.
    * The README opens with at least 3 screenshots of your deployed site, right under the app name and description.
  * One feature beyond the checklist.
    * Something the milestones never asked for, that a user of your app would notice: image uploads, a chart of their data, sharing an item with another user, a dark mode, email reminders. Name it in a README section called Beyond the checklist, say who built it, and show it working in the video's main flow.

# M6 Completed
