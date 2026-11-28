---
layout: home
title: "Nuxt Telegram Auth: Telegram login widget and OAuth for Nuxt"
titleTemplate: false
description: "Nuxt auth module for Telegram login: the Telegram login widget or button, or the OAuth (OpenID Connect) redirect, with the session sealed on the server."

hero:
  name: "Nuxt Telegram Auth"
  text: "Telegram login for Nuxt"
  tagline: Telegram's login widget and OAuth redirect in your Nuxt app, with the session checked and sealed on the server.
  actions:
    - theme: brand
      text: Get Started
      link: /installation
    - theme: alt
      text: View on GitHub
      link: https://github.com/halitsever/nuxt-telegram-auth
  image:
    src: /telegram-logo.png
    alt: Nuxt Telegram Auth

features:
  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"/></svg>'
    title: Popup or redirect
    details: "Drop in the TelegramLoginButton component for Telegram's popup, or send people through the OpenID Connect redirect. Inside Telegram's own browser the login is confirmed in the app."

  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect width="18" height="11" x="3" y="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>'
    title: Checked on the server
    details: Telegram's id_token is verified against its public keys, with PKCE, state and nonce. The browser's copy of the user is never trusted.

  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-5-5 4 4 0 0 1-5-5"/><path d="M8.5 8.5v.01"/><path d="M16 15.5v.01"/><path d="M12 12v.01"/><path d="M11 17v.01"/><path d="M7 14v.01"/></svg>'
    title: No database needed
    details: Sessions live in a sealed, HttpOnly cookie, so there is no database or Redis to set up.

  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"/><path d="m9 12 2 2 4-4"/></svg>'
    title: Pages and routes
    details: "definePageMeta({ telegramAuth: true }) guards pages, requireTelegramSession(event) guards server routes."

  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 16.98h-5.99c-1.1 0-1.95.94-2.48 1.9A4 4 0 0 1 2 17c.01-.7.2-1.4.57-2"/><path d="m6 17 3.13-5.78c.53-.97.1-2.18-.5-3.1a4 4 0 1 1 6.89-4.06"/><path d="m12 6 3.13 5.73C15.66 12.7 16.9 13 18 13a4 4 0 0 1 0 8"/></svg>'
    title: Hooks
    details: Save users to your database, add a role to the session or refuse a login from a server hook.

  - icon: '<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8"/><path d="M21 3v5h-5"/><path d="M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16"/><path d="M8 16H3v5"/></svg>'
    title: Old widget still works
    details: Bots that haven't switched to Telegram Login keep the classic widget, and 1.x sessions carry over.
---

## What it does

nuxt-telegram-auth adds "Log in with Telegram" to a Nuxt app. People sign in with the Telegram account they already have, so there are no passwords to store and no email to confirm. The module handles the whole flow: it shows Telegram's login button or sends the browser to Telegram, checks the answer on your server and keeps the user logged in with a cookie.

It suits apps whose users are already on Telegram, such as a dashboard for a bot, a community site or a tool for a group chat, and any Nuxt project that wants a login without running its own user database.

## How a login works

1. The visitor clicks `<TelegramLoginButton>` and confirms in Telegram's popup, or follows a link to `/auth/telegram` for the redirect flow.
2. Telegram returns an `id_token`. Your server checks it against Telegram's public keys and against the one-time values the module created for that login: a `nonce` for both flows, plus `state` and PKCE for the redirect.
3. The module runs your `telegram-auth:login` hook, if you registered one, and writes the session into a sealed, HttpOnly cookie.
4. `useTelegramSession()` in your components and `requireTelegramSession(event)` in your server routes read that session.

The browser never decides who is logged in. Only data that passed the server checks ends up in the session.

## Requirements

- Nuxt 4.6 or newer.
- Node.js 22.22.3 or a later 22.x, 24.15.0 or a later 24.x, or 26 and newer.
- A Telegram bot with Telegram Login turned on in BotFather, and your site listed in its Allowed URLs.
- A session secret of at least 32 characters in production.

## Start here

- [Quickstart](/installation): install the module, set the secret and add a button.
- [Telegram Login](/telegram-login): the popup and redirect flows and their error codes.
- [Sessions and hooks](/sessions): read the session and react to logins on the server.
- [Page protection](/pages): keep pages for logged-in users only.
- [Migrating from 1.x](/migration): move an existing app and its users to 2.0.
- [Telegram login widget generator](/telegram-login-widget/): pick the button options and copy the code.
- [Blog](/blog/): guides to Telegram Mini Apps, Nuxt auth modules, middleware, sessions and BotFather.
