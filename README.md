# EduLens learning plan

A student tells the page what changed in their life. The page shows which of their next 3 steps changed, and why.

Live page: https://edulensfrontendengineerinternassess.vercel.app/

## Run it

Needs Node 22.18 or newer.

    npm install
    npm run dev

Run the tests with `npm test`.

## How it works

The code has three simple layers:

- `src/domain`: the rules. Works out the new plan and the reasons, and fixes small spelling mistakes in notes. It does not use React.
- `src/data`: the two mock students, and saving each plan in the browser
- `src/ui`: the page, profile, update form and step card

If a student clicks "Keep" on a step, it is never replaced. Its time can still change with the study hours.
The page looks for key words in notes, so it only understands three topics for each student.
"Start over" brings back the first plan.
