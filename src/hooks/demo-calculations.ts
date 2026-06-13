import { GOAL_BUDGET_TYPE_ID } from "../constants/budget-types";
import {
  getRecentUserTransactions,
  isBudgetCreationTransaction,
  type DemoBudget,
  type DemoTransaction,
} from "../services/storageService";

export type BudgetSummary = {
  startingAmount: number;
  spent: number;
  remaining: number;
  balanceLabel: "Remaining" | "Progress";
  isGoal: boolean;
};

export type DemoTotals = {
  startingAmount: number;
  spent: number;
  remaining: number;
  balance: number;
  totalIncome: number;
  totalExpenses: number;
};

export function getMainBudget(budgets: DemoBudget[]): DemoBudget | null {
  return (
    budgets.find((budget) => budget.name === "Main Budget") ??
    budgets[0] ??
    null
  );
}

export function getBudgetTransactions(
  budgetId: number,
  transactions: DemoTransaction[],
  options?: { excludeCreation?: boolean }
): DemoTransaction[] {
  return transactions
    .filter((transaction) => transaction.budgetId === budgetId)
    .filter(
      (transaction) =>
        !options?.excludeCreation || !isBudgetCreationTransaction(transaction)
    )
    .sort(
      (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
    );
}

export function calculateBudgetSummary(
  budget: DemoBudget,
  transactions: DemoTransaction[]
): BudgetSummary {
  const budgetTransactions = transactions.filter(
    (transaction) => transaction.budgetId === budget.id
  );

  const spent = Math.abs(
    budgetTransactions
      .filter(
        (transaction) =>
          transaction.amount < 0 && !isBudgetCreationTransaction(transaction)
      )
      .reduce((sum, transaction) => sum + transaction.amount, 0)
  );

  const isGoal = budget.budgetTypeId === GOAL_BUDGET_TYPE_ID;

  return {
    startingAmount: budget.startingAmount,
    spent,
    remaining: budget.currentAmount,
    balanceLabel: isGoal ? "Progress" : "Remaining",
    isGoal,
  };
}

export function formatBudgetBalance(
  summary: BudgetSummary
): string {
  if (summary.isGoal) {
    return `$${summary.remaining.toFixed(2)} of $${summary.startingAmount.toFixed(2)}`;
  }

  return `$${summary.remaining.toFixed(2)}`;
}

export function calculateTotals(
  budgets: DemoBudget[],
  transactions: DemoTransaction[]
): DemoTotals {
  const budgetSummaries = budgets.map((budget) =>
    calculateBudgetSummary(budget, transactions)
  );

  const totalIncome = transactions
    .filter((transaction) => transaction.amount > 0)
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const totalExpenses = transactions
    .filter((transaction) => transaction.amount < 0)
    .reduce((sum, transaction) => sum + transaction.amount, 0);

  const startingAmount = budgetSummaries.reduce(
    (sum, summary) => sum + summary.startingAmount,
    0
  );

  const spent = budgetSummaries.reduce(
    (sum, summary) => sum + summary.spent,
    0
  );

  const remaining = budgetSummaries.reduce(
    (sum, summary) => sum + summary.remaining,
    0
  );

  return {
    startingAmount,
    spent,
    remaining,
    balance: remaining,
    totalIncome,
    totalExpenses,
  };
}

export { getRecentUserTransactions };
