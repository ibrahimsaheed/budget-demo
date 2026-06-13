export const BUDGET_TYPE_OPTIONS = [
  { value: "1", label: "Budget" },
  { value: "2", label: "Goal" },
] as const;

export const BUDGET_TYPE_ID = 1;
export const GOAL_BUDGET_TYPE_ID = 2;

export const getBudgetTypeLabel = (budgetTypeId: number): string => {
  const match = BUDGET_TYPE_OPTIONS.find(
    (option) => Number(option.value) === budgetTypeId
  );
  return match?.label ?? String(budgetTypeId);
};
