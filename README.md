# CampusFlow — Student Management System Frontend

A responsive HTML, CSS and JavaScript frontend prototype based on the ROSOGOLLA RUNTIME project presentation.

## Run
1. Extract the ZIP.
2. Open the `rosogolla_student_management_frontend` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
4. Use the **View as** selector to switch between Admin, Faculty and Student dashboards.

## Files
- `index.html` — page structure and dashboard views
- `style.css` — responsive layout and visual styling
- `script.js` — sample data, role switching, navigation, search and demo interactions

## Important
This is a frontend-only prototype. The dashboard currently uses sample data in JavaScript. Login, persistent records, attendance submission, marks entry, role permissions and database operations require a backend and MySQL integration. Do not use the demo role selector as real access control.


## Login / password demo
The frontend now includes a role-specific sign-in screen, password show/hide, basic credential checking, and logout.

Demo credentials:
- Admin: `admin@campusflow.edu` / `Admin@123`
- Faculty: `faculty@campusflow.edu` / `Faculty@123`
- Student: `student@campusflow.edu` / `Student@123`

**Security warning:** These credentials are hardcoded in `script.js` only for a classroom/demo prototype. This is NOT production authentication. A real deployment must send credentials over HTTPS to a backend, verify password hashes (e.g. Argon2id or bcrypt), enforce role permissions on every server request, use secure HttpOnly cookies or equivalent session handling, and provide password reset/change flows. Never store real passwords in frontend JavaScript or local/session storage.
