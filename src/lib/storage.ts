
import AsyncStorage from "@react-native-async-storage/async-storage";

// ================================
// TYPES
// ================================

export type User = {
  id: string;
  name: string;
  email: string;
  password: string;
  phone?: string;
  address?: string;
  gender?: string;
  age?: string;
  photo?: string;
};

export type Transaction = {
  id: string;
  type: "topup" | "trip";
  amount: number;
  description: string;
  date: number;
};

// ================================
// STORAGE KEYS
// ================================

const USERS_KEY = "YATRA_USERS";
const CURRENT_USER_KEY = "YATRA_USER";
const WALLET_KEY = "YATRA_WALLET_BALANCE";
const TRANSACTIONS_KEY = "YATRA_TRANSACTIONS";

// ================================
// USER REGISTRATION
// ================================

export async function getUsers(): Promise<User[]> {
  const data = await AsyncStorage.getItem(USERS_KEY);

  return data ? JSON.parse(data) : [];
}

export async function registerUser(
  userData: Omit<User, "id">
): Promise<User> {
  const users = await getUsers();

  const existingUser = users.find(
    (user) =>
      user.email.toLowerCase() === userData.email.toLowerCase()
  );

  if (existingUser) {
    throw new Error("This email is already registered.");
  }

  const newUser: User = {
    ...userData,
    id: Date.now().toString(),
  };

  users.push(newUser);

  await AsyncStorage.setItem(
    USERS_KEY,
    JSON.stringify(users)
  );

  await AsyncStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify(newUser)
  );

  // New user starts with Rs. 0 wallet balance.
  await AsyncStorage.setItem(WALLET_KEY, "0");

  return newUser;
}

// ================================
// USER LOGIN
// ================================

export async function loginUser(
  email: string,
  password: string
): Promise<User> {
  const users = await getUsers();

  const user = users.find(
    (item) =>
      item.email.toLowerCase() === email.toLowerCase() &&
      item.password === password
  );

  if (!user) {
    throw new Error("Invalid email or password.");
  }

  await AsyncStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify(user)
  );

  // Initialize wallet if it does not exist.
  const balance = await AsyncStorage.getItem(WALLET_KEY);

  if (balance === null) {
    await AsyncStorage.setItem(WALLET_KEY, "0");
  }

  return user;
}

// ================================
// GET CURRENT USER
// ================================

export async function getCurrentUser(): Promise<User | null> {
  const data = await AsyncStorage.getItem(CURRENT_USER_KEY);

  return data ? JSON.parse(data) : null;
}

// ================================
// UPDATE USER PROFILE
// ================================

export async function updateUser(
  updatedUser: User
): Promise<void> {
  const users = await getUsers();

  const updatedUsers = users.map((user) =>
    user.id === updatedUser.id ? updatedUser : user
  );

  await AsyncStorage.setItem(
    USERS_KEY,
    JSON.stringify(updatedUsers)
  );

  await AsyncStorage.setItem(
    CURRENT_USER_KEY,
    JSON.stringify(updatedUser)
  );
}

// ================================
// USER LOGOUT
// ================================

export async function logoutUser(): Promise<void> {
  await AsyncStorage.removeItem(CURRENT_USER_KEY);
}

// ================================
// GET WALLET BALANCE
// ================================

export async function getBalance(): Promise<number> {
  const balance = await AsyncStorage.getItem(WALLET_KEY);

  return balance ? Number(balance) : 0;
}

// ================================
// ADD TRANSACTION
// ================================

export async function addTransaction(
  transaction: Transaction
): Promise<void> {
  const data = await AsyncStorage.getItem(TRANSACTIONS_KEY);

  const transactions: Transaction[] = data
    ? JSON.parse(data)
    : [];

  transactions.unshift(transaction);

  await AsyncStorage.setItem(
    TRANSACTIONS_KEY,
    JSON.stringify(transactions)
  );
}

// ================================
// WALLET TOP-UP
// ================================

export async function addMoney(
  amount: number
): Promise<void> {
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error("Please enter a valid top-up amount.");
  }

  const balance = await getBalance();

  const newBalance = balance + amount;

  await AsyncStorage.setItem(
    WALLET_KEY,
    String(newBalance)
  );

  await addTransaction({
    id: Date.now().toString(),
    type: "topup",
    amount,
    description: "Wallet top-up",
    date: Date.now(),
  });
}

// ================================
// PAY BUS FARE
// ================================

export async function payFare(
  amount: number
): Promise<void> {
  if (!Number.isFinite(amount) || amount < 0) {
    throw new Error("Invalid fare amount.");
  }

  const balance = await getBalance();

  if (balance < amount) {
    throw new Error(
      "Insufficient wallet balance. Please top up your wallet."
    );
  }

  const newBalance = balance - amount;

  await AsyncStorage.setItem(
    WALLET_KEY,
    String(newBalance)
  );

  await addTransaction({
    id: Date.now().toString(),
    type: "trip",
    amount,
    description: "Bus trip fare",
    date: Date.now(),
  });
}

// ================================
// GET ALL TRANSACTIONS
// ================================

export async function getTransactions(): Promise<Transaction[]> {
  const data = await AsyncStorage.getItem(TRANSACTIONS_KEY);

  return data ? JSON.parse(data) : [];
}

// ================================
// GET TRIP HISTORY
// ================================

export async function getTripHistory(): Promise<Transaction[]> {
  const transactions = await getTransactions();

  return transactions.filter(
    (transaction) => transaction.type === "trip"
  );
}
