Advanced Expense Tracker is a browser based personal finance application for recording income and expenses. It provides a dashboard, transaction history, charts, and CSV export to help users review their financial activity.

## 🚀 Features

- User sign up and login stored in the browser
- Dashboard showing total income, total expenses, and balance
- Add transactions with a date, type, category, amount, and description
- Categories including Food, Transport, Shopping, Bills, and Other
- View and delete transactions
- Export transaction history as a CSV file
- Pie, bar, and line charts for category and monthly summaries
- Animated styles and a responsive dashboard layout

## 🛠️ Technologies Used

- HTML5
- CSS3
- JavaScript
- Chart.js
- Browser localStorage
- Web Crypto API for password hashing

## 📂 Project Structure

```text
advance_expense_tracker/
├── index.html       # Login and sign up page
├── app.html         # Finance dashboard
├── script.js        # Login and sign up logic
├── style.css        # Login page styles
├── style1.css       # Dashboard styles
└── README.md
```

## ▶️ How to Run

1. Download or clone this repository.
2. Open the project folder in a terminal.
3. Start a local server using Python.

   ```bash
   python -m http.server 8000
   ```

4. Open [http://localhost:8000](http://localhost:8000) in your browser.
5. Sign up, log in, and add your transactions.

### Fix the login page path

The supplied `app.html` redirects to `login.html`, which is not included in the project. Before running, change both occurrences of `login.html` in `app.html` to `index.html` so logout and redirects return to the login page.

## 🌐 Deploy on GitHub Pages

1. Upload the project files to the root of your GitHub repository.
2. Open **Settings → Pages**.
3. Select **Deploy from a branch**, then choose your branch and **/(root)**.
4. Save and open the URL shown in Pages settings after deployment.

## 🔒 Data Storage

Accounts and transactions are stored in the current browser using localStorage. This demo has no server or cloud database. Browser data can be cleared by the user, and the local login mechanism is unsuitable for protecting real financial information. Password hashing requires a secure context such as HTTPS or localhost.

## 🔮 Future Improvements

- Edit existing transactions
- Add budget limits and alerts
- Separate income and expense analytics
- Add a backend with secure authentication and a database

## 🎯 Project Objective

The project demonstrates how web development, local data storage, and chart visualization can help users understand and manage their everyday finances.

## 📄 License

Developed for educational and academic purposes.
