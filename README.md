# Little Joy Studio

**Turn a little thought into a gift someone can keep.**

Little Joy Studio is a free digital gift-making website for creating thoughtful surprises and sharing them with people who matter. Make a personalized gift in minutes, add your own message or photos, and send it with a shareable link.

Create something sweet, funny, memorable, or completely your own — without subscriptions, ads, or paid features.

**Try it:** [Open Little Joy Studio](https://me1000-thekid.github.io/Little-joy-studio/)

## What you can make

Little Joy Studio includes 33 gift styles and interactive experiences, including:

- Digital gift boxes, letters, birthday surprises, and greeting-style gifts.
- Photo keepsakes and memory cards.
- Scratch-to-reveal surprises and interactive gift reveals.
- Flower bouquets, coupons, compliment jars, and scavenger hunts.
- Bubble wrap and other playful little experiences.

## Features

- **Personalized gifts:** Add your own title, message, and optional photos.
- **Live preview:** See your gift as you build it.
- **Shareable links:** Send a link so someone else can open your gift.
- **Gift shelf:** Keep track of gifts on your device.
- **Themes:** Choose from six color themes.
- **Dark mode:** Switch to a darker appearance in Settings.
- **Accounts and cloud syncing:** Optional Supabase-powered accounts can sync gifts across devices.
- **Account security:** Authenticator-app two-factor authentication (2FA) is available through Settings when the account service is configured.
- **Works across devices:** Responsive for phones, Chromebooks, tablets, and desktop browsers.
- **Accessibility support:** Keyboard focus styles and reduced-motion support.

## How to use it

1. Open [Little Joy Studio](https://me1000-thekid.github.io/Little-joy-studio/).
2. Choose **Create** and pick a gift style.
3. Add your message and any optional details or photos.
4. Preview your creation and make any changes.
5. Choose **Share gift** to create a link you can send.

You can create gifts without signing in. Signing in is optional.

## Accounts and cloud saving

Accounts and cross-device syncing use [Supabase](https://supabase.com/). The live website is already configured for its project. If you are setting up your own copy, create a Supabase project, configure the project URL and publishable key in `supabase-config.js`, and run `supabase-setup.sql` in the Supabase SQL Editor.

Only use a Supabase **publishable** key (or legacy **anon** key) in browser code. Never put a service-role key or other secret key in this public repository. The SQL setup enables Row Level Security so signed-in users can access only their own cloud gifts.

To enable authenticator-app 2FA, sign in and open **Settings**. Keep access to your authenticator app secure; losing it may make account recovery harder.

## Privacy and storage

- Without signing in, gifts are stored in the browser on the device where they are created or opened.
- With an account, gifts can also sync to that account's cloud shelf.
- A shareable gift link contains the gift information. Anyone who has the link may be able to view the gift, so avoid putting sensitive or private information in a shared gift.
- Photos are processed in the browser before being included with a gift. Large photos can still make a share link lengthy.

## Built with

Little Joy Studio is built with plain HTML, CSS, and JavaScript. It is designed for static hosting and can be published with GitHub Pages.

## Project structure

- `index.html` — the website and its interface.
- `supabase-config.js` — public Supabase project configuration.
- `supabase-setup.sql` — database table and Row Level Security setup.

---

Made for the little moments that mean a lot.
