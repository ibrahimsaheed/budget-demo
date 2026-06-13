import {
  PAYMENT_TYPE_OPTIONS,
  RECURRENCE_TYPE_OPTIONS,
} from "../constants/lookup-types";

const STORAGE_KEYS = {
  PROFILE: "learning-starter-demo-profile",
  TRANSACTIONS: "learning-starter-demo-transactions",
  BUDGETS: "learning-starter-demo-budgets",
} as const;

export const DEMO_STORAGE_RESET_EVENT = "demo-storage-reset";
export const DEMO_DATA_CHANGED_EVENT = "demo-data-changed";

export const DEMO_USER_ID = 1;

export const BUDGET_CREATION_TRANSACTION_SUFFIX = " Budget Creation";

export function buildBudgetCreationTransactionName(budgetName: string): string {
  return `${budgetName}${BUDGET_CREATION_TRANSACTION_SUFFIX}`;
}

export function isBudgetCreationTransaction(
  transaction: Pick<DemoTransaction, "name">
): boolean {
  return transaction.name.endsWith(BUDGET_CREATION_TRANSACTION_SUFFIX);
}

export function getRecentUserTransactions(
  transactions: DemoTransaction[],
  limit = 5
): DemoTransaction[] {
  return [...transactions]
    .filter((transaction) => !isBudgetCreationTransaction(transaction))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);
}

const DEBIT_PAYMENT_TYPE_ID = PAYMENT_TYPE_OPTIONS[0].id;
const NO_RECURRENCE_TYPE_ID = RECURRENCE_TYPE_OPTIONS[0].id;

export type DemoProfile = {
  firstName: string;
  lastName: string;
  savedAt: string;
};

export type DemoBudget = {
  id: number;
  name: string;
  budgetTypeId: number;
  startingAmount: number;
  currentAmount: number;
};

export type DemoTransaction = {
  id: number;
  userId: number;
  name: string;
  date: string;
  amount: number;
  paymentTypeId: number;
  recurrenceTypeId: number;
  budgetId: number;
  description: string;
};

export type DemoTransactionInput = Partial<DemoTransaction> &
  Pick<DemoTransaction, "name" | "amount" | "budgetId">;

export type DemoBudgetInput = Partial<DemoBudget> &
  Pick<DemoBudget, "name" | "startingAmount">;

export type DemoBudgetUpdateInput = Partial<
  Pick<DemoBudget, "name" | "budgetTypeId" | "startingAmount">
>;

export type DemoTransactionUpdateInput = Partial<
  Omit<DemoTransaction, "id" | "userId">
>;

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) {
      return fallback;
    }
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

function writeJson<T>(key: string, value: T): void {
  localStorage.setItem(key, JSON.stringify(value));
}

function nextId(items: { id: number }[]): number {
  if (!items.length) {
    return 1;
  }
  return Math.max(...items.map((item) => item.id)) + 1;
}

function recalculateBudgetAmounts(
  budgets: DemoBudget[],
  transactions: DemoTransaction[]
): DemoBudget[] {
  return budgets.map((budget) => {
    const transactionTotal = transactions
      .filter((tx) => tx.budgetId === budget.id)
      .reduce((sum, tx) => sum + tx.amount, 0);

    return {
      ...budget,
      currentAmount: budget.startingAmount + transactionTotal,
    };
  });
}

function persistBudgetsAndTransactions(
  budgets: DemoBudget[],
  transactions: DemoTransaction[]
): DemoBudget[] {
  saveTransactions(transactions);
  const recalculatedBudgets = recalculateBudgetAmounts(budgets, transactions);
  saveBudgets(recalculatedBudgets);
  return recalculatedBudgets;
}

export function getProfile(): DemoProfile | null {
  return readJson<DemoProfile | null>(STORAGE_KEYS.PROFILE, null);
}

export function saveProfile(firstName: string, lastName: string): DemoProfile {
  const profile: DemoProfile = {
    firstName: String(firstName).trim(),
    lastName: String(lastName).trim(),
    savedAt: new Date().toISOString(),
  };
  writeJson(STORAGE_KEYS.PROFILE, profile);
  return profile;
}

export function getTransactions(): DemoTransaction[] {
  return readJson<DemoTransaction[]>(STORAGE_KEYS.TRANSACTIONS, []);
}

export function saveTransactions(
  transactions: DemoTransaction[]
): DemoTransaction[] {
  writeJson(STORAGE_KEYS.TRANSACTIONS, transactions);
  return transactions;
}

export function getTransaction(id: number): DemoTransaction | null {
  return getTransactions().find((tx) => tx.id === id) ?? null;
}

export function addTransaction(tx: DemoTransactionInput): DemoTransaction {
  const transactions = getTransactions();
  const transaction: DemoTransaction = {
    id: tx.id ?? nextId(transactions),
    userId: tx.userId ?? DEMO_USER_ID,
    name: tx.name,
    date: tx.date ?? new Date().toISOString(),
    amount: Number(tx.amount),
    paymentTypeId: tx.paymentTypeId ?? DEBIT_PAYMENT_TYPE_ID,
    recurrenceTypeId: tx.recurrenceTypeId ?? NO_RECURRENCE_TYPE_ID,
    budgetId: tx.budgetId,
    description: tx.description ?? "",
  };

  const updatedTransactions = [...transactions, transaction];
  persistBudgetsAndTransactions(getBudgets(), updatedTransactions);

  return transaction;
}

export function updateTransaction(
  id: number,
  data: DemoTransactionUpdateInput
): DemoTransaction | null {
  const transactions = getTransactions();
  const index = transactions.findIndex((tx) => tx.id === id);

  if (index === -1) {
    return null;
  }

  const existing = transactions[index];
  const updated: DemoTransaction = {
    ...existing,
    ...data,
    id: existing.id,
    userId: existing.userId,
    name: data.name ?? existing.name,
    date: data.date ?? existing.date,
    amount: data.amount !== undefined ? Number(data.amount) : existing.amount,
    paymentTypeId: data.paymentTypeId ?? existing.paymentTypeId,
    recurrenceTypeId: data.recurrenceTypeId ?? existing.recurrenceTypeId,
    budgetId: data.budgetId ?? existing.budgetId,
    description: data.description ?? existing.description,
  };

  const updatedTransactions = [...transactions];
  updatedTransactions[index] = updated;
  persistBudgetsAndTransactions(getBudgets(), updatedTransactions);

  return updated;
}

export function deleteTransaction(id: number): DemoTransaction[] {
  const updatedTransactions = getTransactions().filter((tx) => tx.id !== id);
  persistBudgetsAndTransactions(getBudgets(), updatedTransactions);
  return updatedTransactions;
}

export function getBudgets(): DemoBudget[] {
  return readJson<DemoBudget[]>(STORAGE_KEYS.BUDGETS, []);
}

export function saveBudgets(budgets: DemoBudget[]): DemoBudget[] {
  writeJson(STORAGE_KEYS.BUDGETS, budgets);
  return budgets;
}

export function getBudget(id: number): DemoBudget | null {
  return getBudgets().find((budget) => budget.id === id) ?? null;
}

export function addBudget(budget: DemoBudgetInput): DemoBudget {
  const budgets = getBudgets();
  const startingAmount = Number(budget.startingAmount);
  const newBudget: DemoBudget = {
    id: budget.id ?? nextId(budgets),
    name: budget.name,
    budgetTypeId: budget.budgetTypeId ?? 1,
    startingAmount,
    currentAmount: Number(budget.currentAmount ?? startingAmount),
  };

  const updatedBudgets = [...budgets, newBudget];
  saveBudgets(updatedBudgets);

  addTransaction({
    name: buildBudgetCreationTransactionName(newBudget.name),
    date: new Date().toISOString(),
    amount: -startingAmount,
    paymentTypeId: DEBIT_PAYMENT_TYPE_ID,
    recurrenceTypeId: NO_RECURRENCE_TYPE_ID,
    budgetId: newBudget.id,
    description: "Automatic transaction for budget creation",
  });

  return getBudget(newBudget.id) ?? newBudget;
}

export function updateBudget(
  id: number,
  data: DemoBudgetUpdateInput
): DemoBudget | null {
  const budgets = getBudgets();
  const index = budgets.findIndex((budget) => budget.id === id);

  if (index === -1) {
    return null;
  }

  const existing = budgets[index];
  const updated: DemoBudget = {
    ...existing,
    name: data.name ?? existing.name,
    budgetTypeId: data.budgetTypeId ?? existing.budgetTypeId,
    startingAmount:
      data.startingAmount !== undefined
        ? Number(data.startingAmount)
        : existing.startingAmount,
    currentAmount: existing.currentAmount,
  };

  const updatedBudgets = [...budgets];
  updatedBudgets[index] = updated;
  persistBudgetsAndTransactions(updatedBudgets, getTransactions());

  return getBudget(id);
}

export function deleteBudget(id: number): DemoBudget[] {
  const budgets = getBudgets().filter((budget) => budget.id !== id);
  const transactions = getTransactions().filter((tx) => tx.budgetId !== id);
  persistBudgetsAndTransactions(budgets, transactions);
  return getBudgets();
}

export function clearAll(): void {
  localStorage.removeItem(STORAGE_KEYS.PROFILE);
  localStorage.removeItem(STORAGE_KEYS.TRANSACTIONS);
  localStorage.removeItem(STORAGE_KEYS.BUDGETS);
  window.dispatchEvent(new CustomEvent(DEMO_STORAGE_RESET_EVENT));
}

export function resetDemo(): void {
  clearAll();
}

export function seedDemoData(): {
  budgets: DemoBudget[];
  transactions: DemoTransaction[];
  seeded: boolean;
} {
  const existingBudgets = getBudgets();
  const existingTransactions = getTransactions();

  if (existingBudgets.length > 0 || existingTransactions.length > 0) {
    return {
      budgets: existingBudgets,
      transactions: existingTransactions,
      seeded: false,
    };
  }

  const mainBudget = addBudget({
    name: "Main Budget",
    budgetTypeId: 1,
    startingAmount: 5000,
  });

  const today = new Date();
  const daysAgo = (days: number): string => {
    const date = new Date(today);
    date.setDate(date.getDate() - days);
    return date.toISOString();
  };

  const sampleTransactionInputs: DemoTransactionInput[] = [
    {
      name: "Monthly paycheck",
      description: "Salary deposit",
      date: daysAgo(14),
      amount: 3200,
      paymentTypeId: 1,
      recurrenceTypeId: 4,
      budgetId: mainBudget.id,
    },
    {
      name: "Rent payment",
      description: "Monthly rent",
      date: daysAgo(7),
      amount: -1200,
      paymentTypeId: 1,
      recurrenceTypeId: 4,
      budgetId: mainBudget.id,
    },
    {
      name: "Grocery run",
      description: "Weekly groceries",
      date: daysAgo(3),
      amount: -86,
      paymentTypeId: 1,
      recurrenceTypeId: 1,
      budgetId: mainBudget.id,
    },
    {
      name: "Streaming subscription",
      description: "Entertainment",
      date: daysAgo(1),
      amount: -16,
      paymentTypeId: 2,
      recurrenceTypeId: 4,
      budgetId: mainBudget.id,
    },
  ];

  for (const transaction of sampleTransactionInputs) {
    addTransaction(transaction);
  }

  window.dispatchEvent(new CustomEvent(DEMO_DATA_CHANGED_EVENT));

  return {
    budgets: getBudgets(),
    transactions: getTransactions(),
    seeded: true,
  };
}
