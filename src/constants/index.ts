export const sidebarLinks = [
    {
        imgURL: "/icons/home.svg",
        route: "/",
        label: "Home",
    },

    {
        imgURL: "/icons/dollarcircle.svg",
        route: "/my-banks",
        label: "My Banks",
    },

    {
        imgURL: "/icons/transaction.svg",
        route: "/transaction-history",
        label: "Transaction History",
    },

    {
        imgURL: "/icons/money-send.svg",
        route: "/payment-transfer",
        label: "Transfer Funds",
    },

   /*     {
        imgURL: "/icons/home.svg",
        route: "/",
        label: "Home",
    }, */


];

export const ITEMS = [
  {
    id: "2",
    userId: "user_2",
    accountId: "69e77703002e1f4c3ddc", // Caixa Economica
  },
  {
    id: "1",
    userId: "user_1",
    accountId: "69e776ba000d42e18c4b", // BCA
  },
];

export const TRANSACTIONS = [
  {
    id: "69e76c3c0013ab668baf",
    name: "Transcor",
    amount: -2400,
    type: "expense",
    category: "transport",
    status: "completed",
    date: "2026-04-08",
    accountId: "account_1",
  },
  {
    id: "69e76ba30032a8dc3a8f",
    name: "Netflix",
    amount: -999,
    type: "expense",
    category: "subscription",
    status: "pending",
    date: "2026-03-25",
    accountId: "account_2",
  },
  {
    id: "69e76ba30032a8dc3a8f",
    name: "Salary",
    amount: 85000,
    type: "income",
    category: "salary",
    status: "completed",
    date: "2026-04-01",
    accountId: "account_1",
  },
  {
    id: "69e768ee0017c9b3cdc8",
    name: "Supermarket",
    amount: -2500,
    type: "expense",
    category: "food",
    status: "completed",
    date: "2026-04-10",
    accountId: "account_1",
  },
];

export const CARDS = [
  {
    id: "69e774e2003360e2b1f4",
    bankName: "Caixa Economica",
    brand: "Mastercard",
    cardholderName: "Cintia Smile",
    expiryDate: "2027-03-28",
  },
  {
    id: "69e772510029fb895c8a",
    bankName: "BCA",
    brand: "Visa",
    cardholderName: "Cintia Smile",
    expiryDate: "2028-12-21",
  },
];

export const topCategoryStyles = {
  food: {
    bg: "bg-blue-25",
    circleBg: "bg-blue-100",
  },
  transport: {
    bg: "bg-green-25",
    circleBg: "bg-green-100",
  },
  subscription: {
    bg: "bg-purple-25",
    circleBg: "bg-purple-100",
  },
  salary: {
    bg: "bg-yellow-25",
    circleBg: "bg-yellow-100",
  },
};