# iFOUND — React Version

This is the React conversion of the original iFOUND Campus Lost & Found project. The original design, wording, item photos, sample listings, form fields, and browser localStorage approach have been retained.

## Run in VS Code
1. Open this `react-ifound` folder in VS Code.
2. Open the terminal in this folder.
3. Run `npm install`.
4. Run `npm run dev`.
5. Open the local URL shown by Vite (usually `http://localhost:5173`).

## React concepts used
- Components for the header, footer, homepage, listings, forms, profile and item details.
- `useState` for form values, search, category filters, menu, password visibility and image preview.
- `useEffect` for loading saved listings and page behavior.
- React Router for navigation between pages.

## Small React features
- Live item search and category filtering using React state.
- Sort listings by newest, oldest, or item name.
- Live report image preview, including previewing an uploaded photo.

## Note
This remains a front-end demo. Accounts, passwords and reports are stored in this browser's `localStorage`; there is no backend or secure authentication. Do not use real passwords or sensitive contact details.
