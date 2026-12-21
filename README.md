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

The form currently validates entries in the browser and displays a ready state. It does not transmit or store messages. Use the displayed email link to contact Akshar directly.
