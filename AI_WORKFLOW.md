# AI workflow

## 1. Why did I use AI, and what did I decide myself?
I used AI to do the initial wireframe and to get the raw HTML.I use AI for easy completion, to maintain a clear architecture and more productive coding. For my coding agent i use "Ponytail skills" and "Senior Dev tools" so i can get a full review of the code like being inspected by a senior developer.I use AI so I can modify and i copy paste the code by myself after reviewing it, so there is no blackbox coding. 
I decided to add another student to show the whole working process. I chose to use simpler language, especially for the error handling text. I added custom study hours to give users more control over their lifestyle. I added the theme colors and the font style. I decided not to use Google Fonts, so users don't have to go through a privacy breach


## 2. How did I use AI to think through the problem?

I used AI to go through the workflow, and I asked AI about best practices and clean architecture. I asked if Lordicon would be a good practice, and AI advised against it. I asked how well it handles human mistakes. AI said there was no state for it, so I added one: even if the spelling is wrong, it will still be counted.

### Real prompts I typed
1) Use this layout i have given, give me the HTML version of this page.Give all the code in the terminal so i can review it.
2) This is gonna be one page web app, write it React 19, TypeScript, Tailwind CSS 4 and Vite, with mock data. For storage use the localStorage and i will host  on Vercel. This is a frontend only application- no backend needed .

Use clean architecture with each file containing not more than 150 lines of code.
use mock data - the data will be :

Person 1:Noshin Syara, Goal:Get my first frontend internship, 2nd-year CSE student, Skills:Python, HTML and CSS, Basic JavaScript
Interests: Web design, Education apps,Study time: 12 hours/week. Add these for the next steps :Learn React forms,Learn React forms,Make 3 small forms on your own,12 hours/week.

Person 2: Mahriz Hossain,HSC science student.Goal: Get into an engineering university,Skills:Algebra, Mechanics, Problem solving
Interests:Physics, Building gadgets,Study time:20 hours/week

Add loading states,error handling for all sectors(not only code, add the actual cause it has caused and guide users how to avoid solve it), remove all kinds of emojis and replace with animated icons. Use the font pair Roboto+Lora. Use the Hover effect with the color  #7788B6, use the color background= #e9efec, text color = #17262b , main button color: #1d5fd1,unused button- #52646a, error text #9a4a00 . for the images, add some sample avatar.

Use "Ponytail skill" for effective coding.



3) Change the font to QuickSand Bold+ QuickSand Regular. For the changing of the states, for the technical clarificaion- add a small alert box with "This still uses react" and the alert box will dissapear after  4 second.Make it error senssible, even wrong spelling will be counted.

### AI suggestions I rejected or changed
AI suggested full text like "Start over". I changed it into an icon. I added a visible hover effect and custom study hours.

## 3. How will I go forward from here?
All the notes here work on keywords, so "Exam" will always plan for an exam schedule, even if the sentence is "Exam is over". All the data here is hard-coded, which might not be ideal for every student's situation.


### What would break or feel slow first
The initial wait is fake. It's hard-coded, and the error it shows is also a fake one, so for the new backend, I have to add more error states in case the server is down, etc. All the changes stay on one page. A different account or IP address will have a reset version.
### What I would build next
I would use a separate error handling page for each screen. I would use a multi-page workflow. I might add graphs, charts and many other features, such as a detailed graph with a timeline prediction. I might implement localization by adding the Bangla language for the betterment of the students.