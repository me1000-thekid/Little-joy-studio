# Little Joy Studio

A free, original virtual-gift maker built with plain HTML, CSS, and JavaScript. It runs in a browser and is designed to work on phones, Chromebooks, and desktop computers.

## Included

- 33 gift styles, including gift boxes, letters, birthdays, photo keepsakes, scratch reveals, bubble wrap, coupons, flower bouquets, memory cards, compliment jars, scavenger hunts, and more.
- Live gift preview, six color themes, optional photo uploads, and interactive reveal animations.
- Local gift shelf for gifts created or opened on the current device.
- Shareable links that carry the gift data in the URL hash.
- Responsive layout, keyboard-visible focus states, and reduced-motion support.
- Optional email/password accounts, profile names, password reset, and cross-device gift syncing through Supabase. Creating gifts still works without signing in.
- No subscriptions, ads, or paid features. The optional account service needs a free Supabase project.

## Run it

1. Extract the ZIP file.
2. Open `index.html` in a modern browser.
3. Choose **Create**, pick a gift style, add a message, and press **Create my gift**.
4. Press **Copy gift link** to share it.

## Publish it for shareable links

A share link only works for someone else when the site itself is hosted at a public URL. To publish for free with GitHub Pages:

1. Create a GitHub repository.
2. Upload `index.html` to the repository root.
3. Open the repository's **Settings → Pages**.
4. Select **Deploy from a branch**, choose the `main` branch and `/ (root)`, then save.
5. After GitHub Pages publishes the site, use its public URL when creating and sharing gifts.


## Turn on accounts and cloud saving

The login and sign-up screens are included, but real accounts need your own Supabase project. GitHub Pages is static hosting and cannot securely create user accounts or store a shared database by itself.

1. Create a free project at [Supabase](https://supabase.com/dashboard).
2. In the Supabase project, find the **Project URL** and **Publishable key** (the older key may be labelled **anon**). Do not use or publish the **service_role** or any secret key.
3. Open `supabase-config.js` in this repository. Replace `https://YOUR_PROJECT_ID.supabase.co` with the Project URL and replace `YOUR_SUPABASE_PUBLISHABLE_OR_ANON_KEY` with the publishable/anon key. Save and commit the file.
4. In the Supabase **SQL Editor**, open a new query, paste the contents of `supabase-setup.sql`, and run it. This creates the user's gift table with Row Level Security so each signed-in user can access only their own gifts.
5. In Supabase **Authentication → URL Configuration**, set the Site URL to `https://me1000-thekid.github.io/Little-joy-studio/` and add that same URL to the allowed Redirect URLs.
6. Make sure email confirmations are enabled as desired. New accounts may need to click the confirmation link sent to their email before they can sign in.

After the config file and SQL are set up, the **Log in / Sign up** button becomes active. Existing guest gifts on that browser are imported into the first account that signs in there. Later, each account uses its own local cache and cloud rows, so accounts on the same device do not share their private shelves.

The Supabase publishable/anon key is intended for browser use; database security depends on the Row Level Security policies in `supabase-setup.sql`. Never put a Supabase secret or service_role key in this public repository.

## Important storage note

This is a static, server-free version. Gifts are saved in the browser's local storage on the device where they are created or opened. A shared link contains the gift's information, so anyone with that link can view it. Without the optional Supabase setup, the site stores gifts only in the current browser. With Supabase configured and a user signed in, gifts are also synced to that account’s private cloud shelf. Photo gifts are compressed in the browser; very large photos may still make a long link.

All features in this project are free. GitHub Pages has its own service terms and usage limits, which are outside this project.