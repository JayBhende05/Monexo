# Monexo 💸

Monexo is a fintech wallet application built using **Turborepo** with separate apps for Users and Merchants.  
It allows users to deposit, withdraw, and transfer money while maintaining safe transaction handling using Prisma transactions.

---

## 🚀 Features

### 👤 User App
- Login using credentials
- Dashboard with:
  - Home
  - Transfer
  - Transactions
- Wallet balance management
- Deposit money
- Withdraw money
- Transfer money to another user using mobile number
- View all transaction history

### 🏪 Merchant App
- Google Authentication login
- Separate merchant dashboard

### 🏦 Bank Handler Backend
A separate backend service acting as a mock bank server for:
- Processing deposits
- Processing withdrawals
- Updating balances safely

---

## 💳 Deposit Flow

1. User enters card details and amount
2. Request goes to Bank Handler
3. `prisma.$transaction()` safely updates balance
4. Updated balance appears in dashboard

---

## 💸 Withdrawal Flow

1. User enters withdrawal amount
2. Balance validation happens
3. Amount moves to locked balance
4. Bank Handler processes request
5. Final amount gets deducted from wallet

---

## 🔄 Transfer Flow

- User enters recipient mobile number
- Amount is transferred instantly
- Transaction is recorded in history

---

## 🛠️ Tech Stack

- **Frontend:** Next.js, React, Tailwind CSS
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL (Supabase)
- **ORM:** Prisma
- **Monorepo:** Turborepo
- **Authentication:** Credentials + Google OAuth

---

# 📸 Screenshots

## Home Page
![Home Page](https://github.com/JayBhende05/Monexo-/blob/main/screenshots/HomePage.png)

## User Dashboard
![Dashboard](https://github.com/JayBhende05/Monexo-/blob/main/screenshots/Dashboard.png)

## Transfer Page
![Transfer](https://github.com/JayBhende05/Monexo-/blob/main/screenshots/HomePage.png)

## Withdrawal
![Transactions](https://github.com/JayBhende05/Monexo-/blob/main/screenshots/Transaction.png)

## Deposit Flow
![Deposit](https://github.com/JayBhende05/Monexo-/blob/main/screenshots/Deposit.png)

## Transaction
![Deposit](https://github.com/JayBhende05/Monexo-/blob/main/screenshots/Transaction.png)

---

## ⚙️ Installation

```bash
git clone https://github.com/JayBhende05/Monexo-.git

cd monexo

npm install
```

---

## ▶️ Run Project

```bash
npm run dev
```

---

## 📌 Environment Variables

```env
DATABASE_URL=
NEXTAUTH_SECRET=
GOOGLE_CLIENT_ID=
GOOGLE_CLIENT_SECRET=
```

---

## 👨‍💻 Author

Developed as a full-stack fintech wallet project using modern monorepo architecture.