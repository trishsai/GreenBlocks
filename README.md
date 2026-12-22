<p align="center">
  <img src="assets/greenblocks-banner.svg" alt="GreenBlocks — local actions, visible impact" width="100%">
</p>

<p align="center">
  <a href="https://trishsai.github.io/GreenBlocks/">Live prototype</a> ·
  <a href="#features">Features</a> ·
  <a href="#run-locally">Run locally</a> ·
  <a href="#project-context">Project context</a>
</p>

<p align="center">
  <img alt="HTML" src="https://img.shields.io/badge/HTML-Frontend-E8F1E5?style=flat-square&labelColor=234A35">
  <img alt="CSS" src="https://img.shields.io/badge/CSS-Responsive%20UI-E8F1E5?style=flat-square&labelColor=234A35">
  <img alt="JavaScript" src="https://img.shields.io/badge/JavaScript-Interactions-E8F1E5?style=flat-square&labelColor=234A35">
  <img alt="Chart.js" src="https://img.shields.io/badge/Chart.js-Visualization-E8F1E5?style=flat-square&labelColor=234A35">
</p>

## Overview

GreenBlocks is a sustainability rewards prototype that makes everyday actions visible through points, activity history, and community features. It explores how a lightweight web experience could encourage actions such as recycling, taking transit, and reducing energy use.

The original browser prototype was built during the **Cofounder Hackathon (NC State × UNC Charlotte), March 27, 2026**.

## Features

| Area | What you can explore |
| --- | --- |
| Registration | Create a local profile and sign in on the same browser. |
| Activity dashboard | Log sustainability actions and see points, impact scores, and activity history update. |
| Visual analytics | Explore activity trends and category breakdowns with Chart.js. |
| Community | Browse leaderboard, friend, and community views using sample data. |
| Rewards | Explore simulated rewards and the demo ad-claim flow. |
| Personalization | Switch between light and dark themes and revisit saved local state. |

## Run locally

Clone the repository and serve the directory with any static file server.

```sh
git clone https://github.com/trishsai/GreenBlocks.git
cd GreenBlocks
python3 -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). Select **Register**, create a demo profile, and log an activity to explore the dashboard.

The page loads Chart.js and DM Sans from external CDNs. Internet access is needed for those resources.

## How it works

```text
Registration → Local profile → Activity log
                     ↓              ↓
                 localStorage ← Points and charts
                     ↓
              Saved browser state
```

The prototype uses HTML, CSS, and vanilla JavaScript in `index.html`. Chart.js renders the charts. Browser storage keeps profiles, sessions, theme preferences, and activity on the current device. New passwords use a salted PBKDF2 hash through Web Crypto. Existing demo passwords are upgraded after a successful login.

## Tests

Run the registration and login logic tests with Node.js 20 or newer.

```sh
node --test tests/*.test.cjs
```

## Prototype boundaries

- Accounts are local to a browser. There is no server-side identity service or cross-device synchronization.
- Leaderboards, reward offers, and ad interactions include simulated data and flows.
- Impact scores are illustrative points-based estimates, not verified emissions measurements.
- Use demo credentials only. Browser storage is not a secure authentication boundary.

## Project context

| | |
| --- | --- |
| Event | Cofounder Hackathon |
| Universities | NC State × UNC Charlotte (UNCC) |
| Date | March 27, 2026 |
| Project | GreenBlocks |
| Repository | [trishsai/GreenBlocks](https://github.com/trishsai/GreenBlocks) |
| Status | Hackathon prototype |

## Development history

The [March 27 commit history](https://github.com/trishsai/GreenBlocks/commits/main/?since=2026-03-27&until=2026-03-27) records the original hackathon prototype, including its interface, activity dashboard, and rewards flow.

The December 22 repository updates organized the project for GitHub and made it easier to understand and run. They added the README and banner, plus registration tests and local password-handling improvements. The core prototype originated at the hackathon.

## Next steps

- Move identity and activity data to a secure backend.
- Validate activity submissions and define evidence-based impact calculations.
- Add shared community rankings and real reward integrations.
- Expand automated accessibility and interaction tests.

---

<p align="center">GreenBlocks · Built to explore everyday sustainability.</p>
