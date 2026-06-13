import { useCallback, useEffect, useMemo, useState } from "react";
import {
  getPaymentTypeLabel,
  getRecurrenceTypeLabel,
} from "../constants/lookup-types";
import {
  calculateBudgetSummary,
  calculateTotals,
  getBudgetTransactions,
  getMainBudget,
  getRecentUserTransactions,
  type BudgetSummary,
} from "./demo-calculations";
import {
  addBudget as addBudgetToStorage,
  addTransaction as addTransactionToStorage,
  deleteBudget as deleteBudgetFromStorage,
  deleteTransaction as deleteTransactionFromStorage,
  DEMO_DATA_CHANGED_EVENT,
  DEMO_STORAGE_RESET_EVENT,
  getBudget as getBudgetFromStorage,
  getBudgets,
  getTransaction as getTransactionFromStorage,
  getTransactions,
  seedDemoData,
  updateBudget as updateBudgetInStorage,
  updateTransaction as updateTransactionInStorage,
  type DemoBudget,
  type DemoBudgetInput,
  type DemoBudgetUpdateInput,
  type DemoTransaction,
  type DemoTransactionInput,
  type DemoTransactionUpdateInput,
} from "../services/storageService";

type UseDemoDataResult = {
  budgets: DemoBudget[];
  transactions: DemoTransaction[];
  mainBudget: DemoBudget | null;
  startingAmount: number;
  spent: number;
  balance: number;
  totalIncome: number;
  totalExpenses: number;
  remaining: number;
  addTransaction: (tx: DemoTransactionInput) => void;
  deleteTransaction: (id: number) => void;
  updateTransaction: (id: number, data: DemoTransactionUpdateInput) => void;
  addBudget: (budget: DemoBudgetInput) => void;
  updateBudget: (id: number, data: DemoBudgetUpdateInput) => void;
  deleteBudget: (id: number) => void;
  getBudgetById: (id: number) => DemoBudget | null;
  getBudgetSummary: (budgetId: number) => BudgetSummary | null;
  getBudgetTransactionsForBudget: (
    budgetId: number,
    options?: { excludeCreation?: boolean }
  ) => DemoTransaction[];
  getTransactionById: (id: number) => DemoTransaction | null;
  getPaymentTypeName: (id: number) => string;
  getRecurrenceTypeName: (id: number) => string;
  getBudgetName: (id: number) => string;
  loadSampleData: () => { seeded: boolean };
  recentTransactions: DemoTransaction[];
  refresh: () => void;
};

export {
  calculateBudgetSummary,
  calculateTotals,
  formatBudgetBalance,
  getBudgetTransactions,
  getMainBudget,
} from "./demo-calculations";
export type { BudgetSummary } from "./demo-calculations";

export function useDemoData(): UseDemoDataResult {
  const [budgets, setBudgets] = useState<DemoBudget[]>(() => getBudgets());
  const [transactions, setTransactions] = useState<DemoTransaction[]>(() =>
    getTransactions()
  );

  const refresh = useCallback((): void => {
    setBudgets(getBudgets());
    setTransactions(getTransactions());
  }, []);

  useEffect(() => {
    const handleStorageChange = (): void => {
      refresh();
    };

    window.addEventListener(DEMO_STORAGE_RESET_EVENT, handleStorageChange);
    window.addEventListener(DEMO_DATA_CHANGED_EVENT, handleStorageChange);
    return () => {
      window.removeEventListener(DEMO_STORAGE_RESET_EVENT, handleStorageChange);
      window.removeEventListener(DEMO_DATA_CHANGED_EVENT, handleStorageChange);
    };
  }, [refresh]);

  const totals = useMemo(
    () => calculateTotals(budgets, transactions),
    [budgets, transactions]
  );

  const recentTransactions = useMemo(
    () => getRecentUserTransactions(transactions),
    [transactions]
  );

  const mainBudget = useMemo(() => getMainBudget(budgets), [budgets]);

  const getBudgetById = useCallback(
    (id: number): DemoBudget | null =>
      budgets.find((budget) => budget.id === id) ??
      getBudgetFromStorage(id),
    [budgets]
  );

  const getBudgetSummary = useCallback(
    (budgetId: number): BudgetSummary | null => {
      const budget = getBudgetById(budgetId);
      if (!budget) {
        return null;
      }

      return calculateBudgetSummary(budget, transactions);
    },
    [getBudgetById, transactions]
  );

  const getBudgetTransactionsForBudget = useCallback(
    (
      budgetId: number,
      options?: { excludeCreation?: boolean }
    ): DemoTransaction[] =>
      getBudgetTransactions(budgetId, transactions, options),
    [transactions]
  );

  const getTransactionById = useCallback(
    (id: number): DemoTransaction | null =>
      transactions.find((transaction) => transaction.id === id) ??
      getTransactionFromStorage(id),
    [transactions]
  );

  const getPaymentTypeName = useCallback(
    (id: number): string => getPaymentTypeLabel(id),
    []
  );

  const getRecurrenceTypeName = useCallback(
    (id: number): string => getRecurrenceTypeLabel(id),
    []
  );

  const getBudgetName = useCallback(
    (id: number): string => getBudgetById(id)?.name ?? "—",
    [getBudgetById]
  );

  const addTransaction = useCallback(
    (tx: DemoTransactionInput): void => {
      addTransactionToStorage(tx);
      refresh();
    },
    [refresh]
  );

  const deleteTransaction = useCallback(
    (id: number): void => {
      deleteTransactionFromStorage(id);
      refresh();
    },
    [refresh]
  );

  const updateTransaction = useCallback(
    (id: number, data: DemoTransactionUpdateInput): void => {
      updateTransactionInStorage(id, data);
      refresh();
    },
    [refresh]
  );

  const addBudget = useCallback(
    (budget: DemoBudgetInput): void => {
      addBudgetToStorage(budget);
      refresh();
    },
    [refresh]
  );

  const updateBudget = useCallback(
    (id: number, data: DemoBudgetUpdateInput): void => {
      updateBudgetInStorage(id, data);
      refresh();
    },
    [refresh]
  );

  const deleteBudget = useCallback(
    (id: number): void => {
      deleteBudgetFromStorage(id);
      refresh();
    },
    [refresh]
  );

  const loadSampleData = useCallback((): { seeded: boolean } => {
    const result = seedDemoData();
    refresh();
    return { seeded: result.seeded };
  }, [refresh]);

  return {
    budgets,
    transactions,
    mainBudget,
    startingAmount: totals.startingAmount,
    spent: totals.spent,
    balance: totals.balance,
    totalIncome: totals.totalIncome,
    totalExpenses: totals.totalExpenses,
    remaining: totals.remaining,
    addTransaction,
    deleteTransaction,
    updateTransaction,
    addBudget,
    updateBudget,
    deleteBudget,
    getBudgetById,
    getBudgetSummary,
    getBudgetTransactionsForBudget,
    getTransactionById,
    getPaymentTypeName,
    getRecurrenceTypeName,
    getBudgetName,
    loadSampleData,
    recentTransactions,
    refresh,
  };
}
