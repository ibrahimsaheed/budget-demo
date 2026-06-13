import { useForm } from "@mantine/form";
import {
  NumberInput,
  Select,
  SimpleGrid,
  Stack,
  Textarea,
  TextInput,
} from "@mantine/core";
import { DateInput } from "@mantine/dates";
import { routes } from "../../routes";
import { useNavigate, useSearchParams } from "react-router-dom";
import { showNotification } from "@mantine/notifications";
import { useEffect, useMemo } from "react";
import { PageLayout } from "../../components/ui/page-layout";
import { PageHeader } from "../../components/ui/page-header";
import { ContentCard } from "../../components/ui/content-card";
import { DemoEmptyActions } from "../../components/ui/demo-empty-actions";
import { EmptyState } from "../../components/ui/empty-state";
import { FormActions } from "../../components/ui/form-actions";
import {
  PAYMENT_TYPE_OPTIONS,
  RECURRENCE_TYPE_OPTIONS,
} from "../../constants/lookup-types";
import { useDemoData } from "../../hooks/useDemoData";

type TransactionFormValues = {
  name: string;
  date: Date;
  amount: number;
  paymentTypeId: number;
  recurrenceTypeId: number;
  budgetId: number;
  description: string;
};

export const TransactionCreate = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { budgets, addTransaction } = useDemoData();

  const mantineForm = useForm<TransactionFormValues>({
    initialValues: {
      name: "",
      date: new Date(),
      amount: 0,
      paymentTypeId: PAYMENT_TYPE_OPTIONS[0]?.id ?? 0,
      recurrenceTypeId: RECURRENCE_TYPE_OPTIONS[0]?.id ?? 0,
      budgetId: 0,
      description: "",
    },
    validate: {
      name: (value) =>
        !value || !String(value).trim()
          ? "Name must not be empty"
          : value.length > 50
            ? "Name must be 50 characters or less"
            : null,
      description: (value) =>
        value.length > 100 ? "Description must be 100 characters or less" : null,
      amount: (v) =>
        v === undefined || v === null || Number(v) === 0
          ? "Amount is required"
          : null,
      budgetId: (v) => (!v || v === 0 ? "BudgetId is required" : null),
      paymentTypeId: (v) => (!v || v === 0 ? "PaymentTypeId is required" : null),
      recurrenceTypeId: (v) =>
        !v || v === 0 ? "RecurrenceTypeId is required" : null,
    },
  });

  useEffect(() => {
    if (budgets[0]) {
      mantineForm.setFieldValue("budgetId", budgets[0].id);
    }
  }, [budgets]);

  useEffect(() => {
    const dateParam = searchParams.get("date");
    if (!dateParam) return;

    const [year, month, day] = dateParam.split("-").map(Number);
    if (!year || !month || !day) return;

    const parsedDate = new Date(year, month - 1, day);
    if (Number.isNaN(parsedDate.getTime())) return;

    mantineForm.setFieldValue("date", parsedDate);
  }, [searchParams]);

  const budgetOptions = useMemo(
    () =>
      budgets.map((budget) => ({
        value: String(budget.id),
        label: budget.name,
      })),
    [budgets]
  );

  const paymentTypeOptions = useMemo(
    () =>
      PAYMENT_TYPE_OPTIONS.map((option) => ({
        value: String(option.id),
        label: option.label,
      })),
    []
  );

  const recurrenceTypeOptions = useMemo(
    () =>
      RECURRENCE_TYPE_OPTIONS.map((option) => ({
        value: String(option.id),
        label: option.label,
      })),
    []
  );

  const submitTransaction = (values: TransactionFormValues) => {
    addTransaction({
      name: values.name.trim(),
      date: values.date.toISOString(),
      amount: Math.round(Number(values.amount)),
      paymentTypeId: values.paymentTypeId,
      recurrenceTypeId: values.recurrenceTypeId,
      budgetId: values.budgetId,
      description: values.description,
    });

    showNotification({
      message: "Transaction Successfully Created",
      color: "green",
    });
    navigate(routes.transactionListing);
  };

  if (budgets.length === 0) {
    return (
      <PageLayout size="sm">
        <PageHeader
          title="New transaction"
          subtitle="Record a new financial transaction"
        />
        <ContentCard>
          <EmptyState
            title="No budgets yet"
            message="Create a budget or load sample data before adding a transaction."
          >
            <DemoEmptyActions />
          </EmptyState>
        </ContentCard>
      </PageLayout>
    );
  }

  return (
    <PageLayout size="sm">
      <PageHeader
        title="New transaction"
        subtitle="Record a new financial transaction"
      />
      <ContentCard variant="dark">
        <form onSubmit={mantineForm.onSubmit(submitTransaction)}>
          <Stack gap="md">
            <TextInput
              label="Name"
              placeholder="Transaction name"
              withAsterisk
              maxLength={50}
              styles={{
                label: { color: "rgba(255,255,255,0.75)" },
                input: {
                  backgroundColor: "rgba(255,255,255,0.08)",
                  borderColor: "rgba(255,255,255,0.15)",
                  color: "#ffffff",
                },
              }}
              {...mantineForm.getInputProps("name")}
            />

            <DateInput
              label="Date"
              placeholder="Select date"
              withAsterisk
              styles={{
                label: { color: "rgba(255,255,255,0.75)" },
                input: {
                  backgroundColor: "rgba(255,255,255,0.08)",
                  borderColor: "rgba(255,255,255,0.15)",
                  color: "#ffffff",
                },
              }}
              {...mantineForm.getInputProps("date")}
            />

            <NumberInput
              label="Amount"
              placeholder="0"
              hideControls
              withAsterisk
              styles={{
                label: { color: "rgba(255,255,255,0.75)" },
                input: {
                  backgroundColor: "rgba(255,255,255,0.08)",
                  borderColor: "rgba(255,255,255,0.15)",
                  color: "#ffffff",
                },
              }}
              {...mantineForm.getInputProps("amount")}
            />

            <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
              <Select
                label="Payment type"
                withAsterisk
                data={paymentTypeOptions}
                allowDeselect={false}
                value={
                  mantineForm.values.paymentTypeId
                    ? String(mantineForm.values.paymentTypeId)
                    : null
                }
                onChange={(value) =>
                  mantineForm.setFieldValue("paymentTypeId", value ? Number(value) : 0)
                }
                error={mantineForm.errors.paymentTypeId}
                styles={{
                  label: { color: "rgba(255,255,255,0.75)" },
                  input: {
                    backgroundColor: "rgba(255,255,255,0.08)",
                    borderColor: "rgba(255,255,255,0.15)",
                    color: "#ffffff",
                  },
                }}
              />
              <Select
                label="Recurrence type"
                withAsterisk
                data={recurrenceTypeOptions}
                allowDeselect={false}
                value={
                  mantineForm.values.recurrenceTypeId
                    ? String(mantineForm.values.recurrenceTypeId)
                    : null
                }
                onChange={(value) =>
                  mantineForm.setFieldValue(
                    "recurrenceTypeId",
                    value ? Number(value) : 0
                  )
                }
                error={mantineForm.errors.recurrenceTypeId}
                styles={{
                  label: { color: "rgba(255,255,255,0.75)" },
                  input: {
                    backgroundColor: "rgba(255,255,255,0.08)",
                    borderColor: "rgba(255,255,255,0.15)",
                    color: "#ffffff",
                  },
                }}
              />
            </SimpleGrid>

            <Select
              label="Budget"
              withAsterisk
              data={budgetOptions}
              allowDeselect={false}
              value={
                mantineForm.values.budgetId
                  ? String(mantineForm.values.budgetId)
                  : null
              }
              onChange={(value) =>
                mantineForm.setFieldValue("budgetId", value ? Number(value) : 0)
              }
              error={mantineForm.errors.budgetId}
              styles={{
                label: { color: "rgba(255,255,255,0.75)" },
                input: {
                  backgroundColor: "rgba(255,255,255,0.08)",
                  borderColor: "rgba(255,255,255,0.15)",
                  color: "#ffffff",
                },
              }}
            />

            <Textarea
              label="Description"
              placeholder="Optional details"
              withAsterisk
              minRows={2}
              autosize
              maxLength={100}
              styles={{
                label: { color: "rgba(255,255,255,0.75)" },
                input: {
                  backgroundColor: "rgba(255,255,255,0.08)",
                  borderColor: "rgba(255,255,255,0.15)",
                  color: "#ffffff",
                },
              }}
              {...mantineForm.getInputProps("description")}
            />

            <FormActions
              submitLabel="Create transaction"
              onDark
              onCancel={() => navigate(routes.transactionListing)}
            />
          </Stack>
        </form>
      </ContentCard>
    </PageLayout>
  );
};
