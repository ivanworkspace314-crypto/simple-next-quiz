# Simple Quiz App

A lightweight quiz app built with Next.js (App Router) and React.

## Features

- Start button to begin the quiz
- Randomized question order on each start
- Answer feedback with button colors (`btn-correct` / `btn-wrong`)
- Next button appears after answering
- Final score shown at the end (example: `You finished the quiz 2/2`)

## Tech Stack

- Next.js 16
- React 19
- Plain CSS in `app/globals.css`

## Project Structure

- `app/page.js` — main quiz UI and state logic
- `app/questions.js` — question data and `ShuffledQuestions()` helper
- `app/globals.css` — global styles and quiz classes

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Run in development

```bash
npm run dev
```

Open `http://localhost:3000` in your browser.

## Available Scripts

- `npm run dev` — start development server
- `npm run build` — create production build
- `npm run start` — start production server
- `npm run lint` — run ESLint

## How to Add or Edit Questions

Update the array in `app/questions.js`:

```js
const questions = [
	{
		question: "1+1",
		options: [
			{ text: "1", correct: false },
			{ text: "2", correct: true },
			{ text: "3", correct: false },
			{ text: "4", correct: false },
		],
	},
];
```

Each question needs:

- `question` (string)
- `options` (array of choices)
- each option must include `text` and `correct` (boolean)

## Notes

- Shuffling uses `ShuffledQuestions()` in `app/questions.js`.
- Score resets each time the quiz starts.
