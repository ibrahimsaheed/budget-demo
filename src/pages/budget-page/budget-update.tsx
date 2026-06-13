import { Loader, NumberInput, Select, Stack, Text, TextInput } from "@mantine/core";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { showNotification } from "@mantine/notifications";
import { useForm } from "@mantine/form";
import { routes } from "../../routes";
import { PageLayout } from "../../components/ui/page-layout";
import { PageHeader } from "../../components/ui/page-header";
import { ContentCard } from "../../components/ui/content-card";
import { FormActions } from "../../components/ui/form-actions";
import { BUDGET_TYPE_OPTIONS } from "../../constants/budget-types";
import { useDemoData } from "../../hooks/useDemoData";
import { getBudget, type DemoBudget } from "../../services/storageService";

type BudgetUpdateFormValues = {
  name: string;
  budgetTypeId: number;
  startingAmount: number;
  currentAmount: number;
};

export const BudgetUpdate = () => {
  const [budget, setBudget] = useState<DemoBudget | null>(null);
  const navigate = useNavigate();
  const { id } = useParams();
  const { updateBudget } = useDemoData();

  const mantineForm = useForm<BudgetUpdateFormValues>({
    initialValues: {
      name: "",
      budgetTypeId: 0,
      startingAmount: 0,
      currentAmount: 0,
    },
    validate: {
      name: (value) => {
        if (!value.trim()) {
          return "Name is required";
        }
        return value.length > 50 ? "Name must be 50 characters or less" : null;
      },
      budgetTypeId: (value) => (value <= 0 ? "Budget type is required" : null),
      startingAmount: (value) =>
        value <= 0 ? "Starting Amount must be positive" : null,
    },
  });

  useEffect(() => {
    const budgetId = Number(id);

    if (!budgetId) {
      showNotification({ message: "Invalid budget ID", color: "red" });
      navigate(routes.budgetListing);
      return;
    }

    const loadedBudget = getBudget(budgetId);

    if (!loadedBudget) {
      showNotification({ message: "Budget not found", color: "red" });
      navigate(routes.budgetListing);
      return;
    }

    setBudget(loadedBudget);
    mantineForm.setValues({
      name: loadedBudget.name,
      budgetTypeId: loadedBudget.budgetTypeId,
      startingAmount: loadedBudget.startingAmount,
      currentAmount: loadedBudget.currentAmount,
    });
  }, [id, navigate]);

  const submitBudget = (values: BudgetUpdateFormValues) => {
    const budgetId = Number(id);

    if (!budgetId) {
      return;
    }

    updateBudget(budgetId, {
      name: values.name.trim(),
      budgetTypeId: values.budgetTypeId,
      startingAmount: values.startingAmount,
    });

    showNotification({
      message: "Budget Successfully Updated",
      color: "green",
    });
    navigate(routes.budgetListing);
  };

  return (
    <PageLayout size="sm">
      <PageHeader
        title="Update budget"
        subtitle="Modify budget details and amounts"
      />
      <ContentCard>
        {!budget ? (
          <Loader color="dark" />
        ) : (
          <form onSubmit={mantineForm.onSubmit(submitBudget)}>
            <Stack gap="md">
              <TextInput
                {...mantineForm.getInputProps("name")}
                label="Name"
                withAsterisk
                maxLength={100}
              />
              <Select
                label="Budget type"
                placeholder="Select budget type"
                withAsterisk
                data={[...BUDGET_TYPE_OPTIONS]}
                allowDeselect={false}
                value={
                  mantineForm.values.budgetTypeId
                    ? String(mantineForm.values.budgetTypeId)
                    : null
                }
                onChange={(value) =>
                  mantineForm.setFieldValue(
                    "budgetTypeId",
                    value ? Number(value) : 0
                  )
                }
                error={mantineForm.errors.budgetTypeId}
              />
              <NumberInput
                {...mantineForm.getInputProps("startingAmount")}
                label="Starting amount"
                withAsterisk
                min={0}
              />
              <Stack gap={4}>
                <Text size="sm" fw={500}>
                  Current amount
                </Text>
                <Text size="lg" fw={700}>
                  {mantineForm.values.currentAmount}
                </Text>
              </Stack>
              <FormActions
                submitLabel="Save changes"
                onCancel={() => navigate(routes.budgetListing)}
              />
            </Stack>
          </form>
        )}
      </ContentCard>
    </PageLayout>
  );
};
