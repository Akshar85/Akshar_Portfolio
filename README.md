# Akshar Ratanpara — Portfolio

A responsive, single-page portfolio for Akshar Ratanpara, a software engineer working across software development, robotics, and embedded systems. The visual direction uses a monochrome slate palette, emerald accents, and interactive particle artwork.

## Features

- **Particle artwork:** particle typography and a canvas-rendered bust respond to pointer movement. Text particles reassemble and disperse as sections change.
- **Six portfolio sections:** Home, About, Projects, Experience, Skills, and Contact.
- **Draggable circular navigation:** starts at the bottom center, opens into section controls, and folds after a section is selected.
- **Dark and light themes:** the round theme control switches particle and text contrast. The selected theme is saved in browser `localStorage`.
- **Responsive layout:** sections and controls adapt to smaller screens.
- **Contact validation:** names accept letters and spaces; phone numbers accept 7–15 digits and an optional leading `+`; email addresses are checked for a valid format. Errors are shown beside the relevant field.
- **Reduced motion support:** particle animations respond to the operating system’s reduced motion setting.

## Requirements

- Node.js and npm

## Run locally

```bash
npm install
npm run dev
```

Vite prints the local development URL in the terminal.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the Vite development server. |
| `npm run build` | Run the TypeScript build and create production files in `dist/`. |
| `npm run preview` | Serve the production build locally for review. |

## Project structure

```text
src/
  App.tsx                         Portfolio sections and interactions
  style.css                       Theme, layout, and responsive styles
  components/ui/particle-title.tsx Particle title animation
basic_details/                    Source documents used for portfolio information
Certificate/                      Certification source files
```

## Contact form note

The contact form validates in the browser and again on the server, then sends messages to `aksharratanapara@gmail.com` through Gmail SMTP. It only accepts same-origin POST requests, has a small request-body limit and a honeypot field, and never accepts a recipient address from the browser.

### Configure SMTP locally

1. Enable 2-Step Verification on the Google account used to send mail.
2. Create a Google App Password for this project (when available).
3. In the root `.env` file, set `SMTP_USER` to the full Gmail address and paste the App Password into `SMTP_PASS`.
4. Restart `npm run dev` after changing the environment file.

`SMTP_USER` uses the Gmail address because Gmail SMTP authenticates with the full account address. `Akshar` is used as the sender display name. Do not add a `VITE_` prefix to either setting; SMTP credentials must stay on the server. `.env` is ignored by Git. For the live Vercel deployment, add `SMTP_USER` and `SMTP_PASS` under the project’s Environment Variables settings for each environment and redeploy. Do not upload the local `.env` file.

The SMTP connection uses implicit TLS on port 465, requires TLS 1.2 or newer, and verifies the server certificate. The `.env` file itself is plain text on your computer, so keep the App Password out of source control and use Vercel’s encrypted environment-variable storage for deployment.
