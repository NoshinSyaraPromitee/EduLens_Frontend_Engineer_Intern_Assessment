# EduLens learning plan

One page where a student reports a life change and sees which of their next 3 steps changed, and why.

## Run it

Needs Node 22.18 or newer.

    npm install
    npm run dev

Run the plan logic tests with `npm test`.

## How it works

- `src/data.ts`: two mock students with their steps and life changes
- `src/planner.ts`: works out the new plan and the reason for each change
- `src/progress.ts`: saves each student's plan in the browser
- `src/components`: profile, update form and step card

Pinned steps are never replaced. Their timing can still change with the study hours.
Notes are matched by keyword, so each student only has three topics the page understands.
"Start over" returns the selected student to their first plan.
