import { useEffect, useMemo, useState } from "react";
import api from "../config/axios";
import {
  PAYMENT_TYPE_OPTIONS,
  RECURRENCE_TYPE_OPTIONS,
} from "../constants/lookup-types";
import {
  ApiResponse,
  BudgetGetDto,
  PaymentTypeGetDto,
  RecurrenceTypeGetDto,
} from "../constants/types";

const paymentTypesFromConstants: PaymentTypeGetDto[] = PAYMENT_TYPE_OPTIONS.map(
  (option) => ({
    id: option.id,
    name: option.label,
  })
);

const recurrenceTypesFromConstants: RecurrenceTypeGetDto[] =
  RECURRENCE_TYPE_OPTIONS.map((option) => ({
    id: option.id,
    name: option.label,
  }));

export const useTransactionLookups = () => {
  const [budgets, setBudgets] = useState<BudgetGetDto[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const budgetRes = await api.get<ApiResponse<BudgetGetDto[]>>(
          "/api/budgets"
        );

        if (cancelled) return;

        setBudgets(budgetRes.data.data ?? []);
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, []);

  const paymentTypeById = useMemo(
    () =>
      new Map(
        paymentTypesFromConstants.map((paymentType) => [
          paymentType.id,
          String(paymentType.name),
        ])
      ),
    []
  );

  const recurrenceTypeById = useMemo(
    () =>
      new Map(
        recurrenceTypesFromConstants.map((recurrenceType) => [
          recurrenceType.id,
          String(recurrenceType.name),
        ])
      ),
    []
  );

  const budgetById = useMemo(
    () => new Map(budgets.map((budget) => [budget.id, String(budget.name)])),
    [budgets]
  );

  return {
    loading,
    getPaymentTypeName: (id: number) => paymentTypeById.get(id) ?? "—",
    getRecurrenceTypeName: (id: number) => recurrenceTypeById.get(id) ?? "—",
    getBudgetName: (id: number) => budgetById.get(id) ?? "—",
  };
};

export const getMainBudget = (budgets: BudgetGetDto[]) =>
  budgets.find((budget) => String(budget.name) === "Main Budget") ?? budgets[0];
