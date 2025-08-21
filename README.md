# 🎟️ QuickTickets – Fullstack Blockchain DApp

QuickTickets היא אפליקציית בלוקצ'יין המדמה מערכת למכירת כרטיסים באמצעות NFT ותוכנית נאמנות (ERC-20). המערכת כוללת:

- חוזה EventManager לפרסום אירועים וקניית כרטיסים
- NFT עבור כרטיסים
- ERC-20 QTToken כתגמול
- פרונט React אינטראקטיבי להתחברות, קנייה, הטבות ועוד

---

## 🚀 הפעלה מלאה של הפרויקט

### 1. התקנת התלויות

```bash
npm install
cd frontend
npm install
```

---

## ⚙️ שלב 1: הרצת רשת Hardhat מקומית

פתח טרמינל חדש והרץ:

```bash
npx hardhat node
```

> זה יפתח רשת בלוקצ'יין מקומית בכתובת:
> `http://127.0.0.1:8545`

במסך שתקבל יופיעו 20 ארנקים עם כתובות ו־Private Keys.

**שמור את אחת מהן – נשתמש בה ב-MetaMask.**

---

## 🦊 שלב 2: הוספת רשת ל-MetaMask

1. פתח את MetaMask
2. לחץ על בחירת רשת (למעלה)
3. לחץ על **Add Network Manually**
4. מלא את הפרטים הבאים:

```
Network Name: Hardhat
RPC URL: http://127.0.0.1:8545
Chain ID: 31337
Currency Symbol: ETH
```

5. אשר

---

## 🔑 שלב 3: הוספת חשבון ידני ב-MetaMask

1. לחץ על סמל הפרופיל > Import Account
2. העתק את אחד ה־Private Keys מהטרמינל של Hardhat
3. הדבק > Confirm

---

## 🔨 שלב 4: פריסת החוזים

בחלון טרמינל חדש, הרץ:

```bash
npx hardhat run scripts/deploy.js --network localhost
```

בסיום תראה הודעה כמו:

```
✅ Contracts deployed:
EventManager: 0x...
TicketNFT: 0x...
QTToken: 0x...
```

העתק את הכתובת של EventManager והדבק אותה בקובץ:
```js
// frontend/src/config.js
export const EVENT_MANAGER_ADDRESS = "הכתובת החדשה פה";
```

---

## 🖥️ שלב 5: הרצת הפרונטאנד

```bash
cd frontend
npm start
```

פתח את הדפדפן שלך וגש לכתובת:

```
http://localhost:3000
```

---

## 🧪 תכונות עיקריות

- יצירת אירועים (מנהל)
- קניית כרטיס (NFT)
- קבלת QTToken (ERC-20)
- מימוש הנחה לפני קנייה באמצעות טוקנים
- הצגת כרטיסים שנקנו (כולל שם)
- מניעת קנייה כפולה
- ממשק משתמש נוח ומעוצב

---

## 🛠️ דרישות מערכת

- Node.js (v18+ מומלץ)
- MetaMask מותקן
- דפדפן מודרני (Chrome / Brave)
- Hardhat (מותקן אוטומטית)

---

## 📁 מבנה תיקיות

```
├── contracts/           # חוזים חכמים (Solidity)
├── scripts/             # סקריפטים לפריסה
├── frontend/            # אפליקציית React
│   ├── components/
│   ├── App.jsx
│   └── config.js        # כתובת חוזה
├── hardhat.config.js
└── README.md
```

---

## 📌 טיפים

- כל פעם שאתה סוגר את `npx hardhat node`, תצטרך לפרוס מחדש את החוזים
- ודא שאתה מעדכן את `EVENT_MANAGER_ADDRESS` בכל הרצה
- ניתן לבדוק כל פעולה ב־MetaMask או ב־console

בהצלחה! 🎉