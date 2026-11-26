# Workshop: "It works, ship it!" 🍕

## The story

You have just joined the team behind **PizzaDash**, the internal dashboard and online ordering app of a small pizzeria.
The app is in production and _it works_: customers order pizzas, the kitchen cooks them, the boss checks the numbers.

But nobody on the team is happy. Customers complain about ordering, the kitchen complains about the screen,
the boss complains that "the dashboard is slow", and every new feature takes forever.
Several developers have worked on it over the years, each in their own style.

Your manager asks you a simple question:

> **"What is wrong with this app, and what should we do first?"**

## Your task

Review the app the way a senior developer, a UX designer and a QA engineer would, and write a
**prioritized TODO list**. Don't fix anything yet. Today is about finding problems and planning.

Look at it from every angle:

- 🧑‍🍳 **as a user**: click through every flow, as every role
- 🔍 **in the browser DevTools**: Network, Console, Application (storage), Performance, Lighthouse
- 📦 **as a developer**: the code, the structure, the dependencies, the configuration
- 🚀 **as DevOps**: install, typecheck, build and the size of the result

You don't need to be a React expert. Many of the problems can be found without reading a single line of code.

## Setup

Please do this **before** the workshop: `npm install` downloads about 480 MB.
You need Node.js 18+ (22 LTS recommended), Git, a code editor and Chrome, Edge or Firefox.

```bash
npm install
npm run db:reset
npm run dev
```

Open http://localhost:3000. The fake API runs on http://localhost:3001 (you can open it in the browser too).

| Role        | Email                  | Password   |
| ----------- | ---------------------- | ---------- |
| Client      | `anna@example.com`     | `pizza123` |
| Developer   | `dev@pizzadash.local`  | `dev123`   |
| Super admin | `boss@pizzadash.local` | `admin`    |

Different roles see different parts of the app. Make sure you look at all of them.

## Agenda (1.5 hours)

| Time      | What                                                                                                   |
| --------- | ------------------------------------------------------------------------------------------------------ |
| 10–15 min | **Intro**: the context, what to look for, setup (install before the workshop if you can)               |
| 30 min    | **Bug hunt**: find as much as you can and write it down as you go (see the split below)               |
| ~30 min   | **Your findings**: everyone presents their **top 3** things to fix, about 3 minutes per person        |
| 20–25 min | **Wrap-up**: the full list of findings with priorities, a few examples explained, Q&A                  |

A way to split the 30-minute bug hunt:

- **~10 min, be a customer.** Log in as the client, browse the menu, order a pizza, check your orders and profile.
- **~10 min, be the staff.** Log in as the developer and the super admin and use every page, with DevTools open (Network, Console, Application).
- **~10 min, read the code.** `package.json`, the configuration files and `src/`. Run `npm run build` in a second terminal and look at the size of `dist/assets`.
- **Last 2 minutes:** pick your top 3 and decide how you'll present them.

## How to write a TODO item

```md
### [AREA] Short title
- Where: page / flow / file
- What is wrong: what you saw, and how to reproduce it
- Why it matters: impact on users, business, security, performance or developers
- Proposed fix: what you would do
- Priority: P1 (fix now) / P2 (soon) / P3 (nice to have)
- Effort: S / M / L
```

Areas: `CODE`, `ARCHITECTURE`, `DEPENDENCIES`, `PERFORMANCE`, `SECURITY`, `UX`, `UI`, `ACCESSIBILITY`, `DATA/API`, `TOOLING`.

## Checklist of questions

Use it as inspiration. Every question has at least one answer in this app.

**User flows**

- How many clicks does it take to order one pizza? Two different pizzas?
- What does each role see right after logging in?
- What happens when you make a mistake in a form, refresh the page or use the browser's back button?
- Does the app tell you clearly what happened after each action?

**UI**

- Do similar things (buttons, tables, dialogs, titles, statuses, prices, dates) look and behave the same way everywhere?
- How much data fits on one screen? How much do you have to scroll?
- Can you read everything, or is something cut off or hidden?
- What happens on a smaller laptop screen? On a phone?

**DevTools**

- How many requests does the app send while you type in a search field? In which order do the answers come back?
- What happens in the Network tab after you leave a page?
- Does the server send more data than the screen shows? Data that the user should not see at all?
- Is any data on the screen missing even though the server sent it?
- What is stored in Local Storage? What happens if you change it?
- What shows up in the Console while you use the app?

**Code**

- How many dialogs, buttons, tables and loaders are there? How many of them do the same job?
- How does data get from the top of the app to the component that needs it?
- How are permissions checked? In how many different ways?
- Which packages in `package.json` are used? Which ones do the same job?
- How strict is TypeScript here?

**Build & deploy**

- How long do install, typecheck and build take?
- How big is the JavaScript the browser has to download before it shows the login page?
- What is inside `dist/`, and should all of it be published?

<details>
<summary>💡 Hints (open only if you are stuck)</summary>

- Try typing slowly, then quickly, in different search fields and compare the Network tab.
- Compare how the same price, date or order status is shown on different pages.
- Look at the response of a request in the Network tab and compare it field by field with the table on the screen.
- Log in as a client and look carefully at the menu on the left. Then open the Application tab.
- Try every page with a narrower browser window. Try to reach the last column of every table.
- Run `npm run build` and look at the size of the files in `dist/assets`.
- Search the code for `import * as`, `setInterval`, `dangerouslySetInnerHTML` and `localStorage`.
- Stop the API server (`json-server`) and use the app. What does the user see?

</details>
