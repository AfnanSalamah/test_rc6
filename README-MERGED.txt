TalentFlow merged front-end

Structure:
- src/hr: HR pages, layout, data, context, styles, assets
- src/user: User/Applicant pages, layout, data, context, styles, assets
- src/App.jsx: Main routes that combine everything

Main routes:
- / : Welcome page
- /login : Login page
- /register : Register page
- /hr/dashboard : HR dashboard after HR login
- /user/jobs : User/Applicant job listing page

Run:
1) npm install --legacy-peer-deps
2) npm run dev

Tested:
- npm run build passed successfully.
