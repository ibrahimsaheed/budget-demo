import {
  Loader,
  NumberInput,
  Select,
  SimpleGrid,
  Stack,
  Textarea,
  TextInput,
} from "@mantine/core";
import { DateInput } from "@mantine/dates";
import { useEffect, useMemo, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { showNotification } from "@mantine/notifications";
import { useForm } from "@mantine/form";
import { routes } from "../../routes";
import { PageLayout } from "../../components/ui/page-layout";
import { PageHeader } from "../../components/ui/page-header";
import { ContentCard } from "../../components/ui/content-card";
import { FormActions } from "../../components/ui/form-actions";
import {
  PAYMENT_TYPE_OPTIONS,
  RECURRENCE_TYPE_OPTIONS,
} from "../../constants/lookup-types";
import { useDemoData } from "../../hooks/useDemoData";
import { getTransaction, type DemoTransaction } from "../../services/storageService";

type TransactionFormValues = {
  name: string;
  date: Date;
  amount: number;
  paymentTypeId: number;
  recurrenceTypeId: number;
  budgetId: number;
  description: string;
};

export const TransactionUpdate = () => {
  const [transaction, setTransaction] = useState<DemoTransaction | null>(null);
  const navigate = useNavigate();
  const { id } = useParams();
  const { budgets, updateTransaction } = useDemoData();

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
      name: (value) => {
        if (!value.trim()) {
          return "Name must not be empty";
        }
        return value.length > 50 ? "Name must be 50 characters or less" : null;
      },
      description: (value) =>
        value.length > 100 ? "Description must be 100 characters or less" : null,
      amount: (value) =>
        value === undefined || value === null || Number(value) === 0
          ? "Amount is required"
          : null,
      budgetId: (value) => (!value || value === 0 ? "Budget is required" : null),
      paymentTypeId: (value) =>
        !value || value === 0 ? "Payment type is required" : null,
      recurrenceTypeId: (value) =>
        !value || value === 0 ? "Recurrence type is required" : null,
    },
  });

  useEffect(() => {
    const transactionId = Number(id);

    if (!transactionId) {
      showNotification({ message: "Invalid transaction ID", color: "red" });
      navigate(routes.transactionListing);
      return;
    }

    const loadedTransaction = getTransaction(transactionId);

    if (!loadedTransaction) {
      showNotification({ message: "Transaction not found", color: "red" });
      navigate(routes.transactionListing);
      return;
    }

    setTransaction(loadedTransaction);
    mantineForm.setValues({
      name: loadedTransaction.name,
      date: new Date(loadedTransaction.date),
      amount: loadedTransaction.amount,
      paymentTypeId: loadedTransaction.paymentTypeId,
      recurrenceTypeId: loadedTransaction.recurrenceTypeId,
      budgetId: loadedTransaction.budgetId,
      description: loadedTransaction.description,
    });
  }, [id, navigate]);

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
    const transactionId = Number(id);

    if (!transactionId) {
      return;
    }

    updateTransaction(transactionId, {
      name: values.name.trim(),
      date: values.date.toISOString(),
      amount: Math.round(Number(values.amount)),
      paymentTypeId: values.paymentTypeId,
      recurrenceTypeId: values.recurrenceTypeId,
      budgetId: values.budgetId,
      description: values.description,
    });

    showNotification({
      message: "Transaction Successfully Updated",
      color: "green",
    });
    navigate(routes.transactionListing);
  };

  return (
    <PageLayout size="sm">
      <PageHeader
        title="Update transaction"
        subtitle="Edit transaction details"
      />
      <ContentCard>
        {!transaction ? (
          <Loader color="dark" />
        ) : (
          <form onSubmit={mantineForm.onSubmit(submitTransaction)}>
            <Stack gap="md">
              <TextInput
                {...mantineForm.getInputProps("name")}
                label="Name"
                withAsterisk
                maxLength={50}
              />
              <DateInput
                label="Date"
                withAsterisk
                {...mantineForm.getInputProps("date")}
              />
              <NumberInput
                {...mantineForm.getInputProps("amount")}
                label="Amount"
                withAsterisk
                hideControls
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
                    mantineForm.setFieldValue(
                      "paymentTypeId",
                      value ? Number(value) : 0
                    )
                  }
                  error={mantineForm.errors.paymentTypeId}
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
              />
              <Textarea
                {...mantineForm.getInputProps("description")}
                label="Description"
                withAsterisk
                minRows={2}
                autosize
                maxLength={100}
              />
              <FormActions
                submitLabel="Save changes"
                onCancel={() => navigate(routes.transactionListing)}
              />
            </Stack>
          </form>
        )}
      </ContentCard>
    </PageLayout>
  );
};
