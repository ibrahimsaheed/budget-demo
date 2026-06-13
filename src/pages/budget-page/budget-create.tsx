import { useForm } from "@mantine/form";
import { NumberInput, Select, Stack, TextInput } from "@mantine/core";
import { routes } from "../../routes";
import { useNavigate } from "react-router-dom";
import { showNotification } from "@mantine/notifications";
import { PageLayout } from "../../components/ui/page-layout";
import { PageHeader } from "../../components/ui/page-header";
import { ContentCard } from "../../components/ui/content-card";
import { FormActions } from "../../components/ui/form-actions";
import { BUDGET_TYPE_OPTIONS } from "../../constants/budget-types";
import { useDemoData } from "../../hooks/useDemoData";

type BudgetCreateFormValues = {
  name: string;
  budgetTypeId: number;
  startingAmount: number;
};

export const BudgetCreate = () => {
  const navigate = useNavigate();
  const { addBudget } = useDemoData();

  const mantineForm = useForm<BudgetCreateFormValues>({
    initialValues: {
      name: "",
      budgetTypeId: 0,
      startingAmount: 0,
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

  const submitBudget = (values: BudgetCreateFormValues) => {
    addBudget({
      name: values.name.trim(),
      budgetTypeId: values.budgetTypeId,
      startingAmount: values.startingAmount,
    });

    showNotification({
      message: "Budget Successfully Created",
      color: "green",
    });
    navigate(routes.budgetListing);
  };

  return (
    <PageLayout size="sm">
      <PageHeader
        title="New budget"
        subtitle="Create a new budget to track spending"
      />
      <ContentCard>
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
                mantineForm.setFieldValue("budgetTypeId", value ? Number(value) : 0)
              }
              error={mantineForm.errors.budgetTypeId}
            />
            <NumberInput
              {...mantineForm.getInputProps("startingAmount")}
              label="Starting amount"
              withAsterisk
              min={0}
            />
            <FormActions
              submitLabel="Create budget"
              onCancel={() => navigate(routes.budgetListing)}
            />
          </Stack>
        </form>
      </ContentCard>
    </PageLayout>
  );
};
