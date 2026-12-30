# EduLens learning plan

A student tells the page what changed in their life. The page shows which of their next 3 steps changed, and why.

Live page: https://edulensfrontendengineerinternassess.vercel.app/

## Run it

Needs Node 22.18 or newer.

    npm install
    npm run dev

Run the tests with `npm test`.

## How it works

- `src/data.ts`: two mock students with their steps and life changes
- `src/planner.ts`: works out the new plan and the reason for each change
- `src/spelling.ts`: fixes small spelling mistakes in notes
- `src/progress.ts`: saves each student's plan in the browser
- `src/components`: profile, update form and step card

If a student clicks "Keep" on a step, it is never replaced. Its time can still change with the study hours.
The page looks for key words in notes, so it only understands three topics for each student.
"Start over" brings back the first plan.
