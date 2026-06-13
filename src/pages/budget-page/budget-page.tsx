import { showNotification } from "@mantine/notifications";
import {
  Box,
  Button,
  Collapse,
  Group,
  SimpleGrid,
  Stack,
  Text,
  Title,
} from "@mantine/core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faChevronDown,
  faChevronUp,
  faPencil,
  faPlus,
  faTrash,
} from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import { routes } from "../../routes";
import { PageLayout } from "../../components/ui/page-layout";
import { PageHeader } from "../../components/ui/page-header";
import { PrimaryButton } from "../../components/ui/form-actions";
import { AppTable, DataTableCard, MobileRecordCard, MobileRecordList } from "../../components/ui/data-table";
import { ContentCard } from "../../components/ui/content-card";
import { EmptyState } from "../../components/ui/empty-state";
import { colors, typography } from "../../styles/design-tokens";
import { getBudgetTypeLabel } from "../../constants/budget-types";
import {
  formatBudgetBalance,
  useDemoData,
} from "../../hooks/useDemoData";

const formatCurrency = (amount: number): string => `$${amount.toFixed(2)}`;

export const BudgetListing = () => {
  const {
    budgets,
    deleteBudget,
    getBudgetSummary,
    getBudgetTransactionsForBudget,
    getPaymentTypeName,
  } = useDemoData();
  const navigate = useNavigate();
  const [expandedBudgetId, setExpandedBudgetId] = useState<number | null>(null);

  const handleEdit = (id: number): void => {
    navigate(routes.budgetUpdate.replace(":id", id.toString()));
  };

  const handleDelete = (id: number): void => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this Budget?"
    );
    if (!confirmed) return;

    deleteBudget(id);

    if (expandedBudgetId === id) {
      setExpandedBudgetId(null);
    }

    showNotification({
      title: "Success",
      message: "Budget deleted successfully.",
      color: "green",
    });
  };

  const toggleTransactions = (budgetId: number): void => {
    setExpandedBudgetId((current) => (current === budgetId ? null : budgetId));
  };

  const viewAllTransactions = (budgetId: number): void => {
    navigate(`${routes.transactionListing}?budgetId=${budgetId}`);
  };

  return (
    <PageLayout>
      <PageHeader
        title="Budgets"
        subtitle="Track and manage your budget allocations"
        action={
          <PrimaryButton
            onClick={() => navigate(routes.budgetCreate)}
            leftSection={<FontAwesomeIcon icon={faPlus} />}
          >
            New budget
          </PrimaryButton>
        }
      />

      {budgets.length === 0 ? (
        <DataTableCard>
          <EmptyState
            title="No budgets yet"
            message="Create a budget to start tracking your spending and savings goals."
          />
        </DataTableCard>
      ) : (
        <Stack gap="md">
          {budgets.map((budget) => {
            const summary = getBudgetSummary(budget.id);
            if (!summary) {
              return null;
            }

            const budgetTransactions = getBudgetTransactionsForBudget(
              budget.id,
              { excludeCreation: true }
            );
            const isExpanded = expandedBudgetId === budget.id;

            return (
              <ContentCard key={budget.id}>
                <Stack gap="md">
                  <Group justify="space-between" align="flex-start" wrap="wrap">
                    <Stack gap={4}>
                      <Title
                        order={4}
                        style={{
                          letterSpacing: typography.headingLetterSpacing,
                          color: colors.text,
                        }}
                      >
                        {budget.name}
                      </Title>
                    </Stack>

                    <Group gap={6} wrap="wrap">
                      <Button
                        size="sm"
                        variant="subtle"
                        onClick={() => toggleTransactions(budget.id)}
                        leftSection={
                          <FontAwesomeIcon
                            icon={isExpanded ? faChevronUp : faChevronDown}
                          />
                        }
                        styles={{
                          root: { color: colors.text, minHeight: 44 },
                        }}
                      >
                        Transactions
                      </Button>
                      <Button
                        size="sm"
                        variant="subtle"
                        onClick={() => handleEdit(budget.id)}
                        styles={{
                          root: { color: colors.text, minWidth: 44, minHeight: 44 },
                        }}
                      >
                        <FontAwesomeIcon icon={faPencil} />
                      </Button>
                      <Button
                        size="sm"
                        variant="subtle"
                        color="red"
                        onClick={() => handleDelete(budget.id)}
                        styles={{ root: { minWidth: 44, minHeight: 44 } }}
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </Button>
                    </Group>
                  </Group>

                  <SimpleGrid cols={{ base: 1, xs: 2, sm: 4 }} spacing="md">
                    <Stack gap={2}>
                      <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
                        Starting amount
                      </Text>
                      <Text fw={700}>{formatCurrency(summary.startingAmount)}</Text>
                    </Stack>
                    <Stack gap={2}>
                      <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
                        Spent
                      </Text>
                      <Text fw={700}>{formatCurrency(summary.spent)}</Text>
                    </Stack>
                    <Stack gap={2}>
                      <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
                        {summary.balanceLabel}
                      </Text>
                      <Text fw={700}>{formatBudgetBalance(summary)}</Text>
                    </Stack>
                    <Stack gap={2}>
                      <Text size="xs" c="dimmed" tt="uppercase" fw={600}>
                        Type
                      </Text>
                      <Text fw={700}>
                        {getBudgetTypeLabel(budget.budgetTypeId)}
                      </Text>
                    </Stack>
                  </SimpleGrid>

                  <Collapse in={isExpanded}>
                    <Stack gap="sm" pt="xs">
                      <Group justify="space-between" align="center">
                        <Text size="sm" fw={600}>
                          Transactions for this budget
                        </Text>
                        <Button
                          size="sm"
                          variant="light"
                          onClick={() => viewAllTransactions(budget.id)}
                          styles={{
                            root: {
                              backgroundColor: colors.cardLight,
                              color: colors.text,
                              minHeight: 44,
                            },
                          }}
                        >
                          View all
                        </Button>
                      </Group>

                      {budgetTransactions.length === 0 ? (
                        <Text size="sm" c="dimmed">
                          No user transactions yet for this budget.
                        </Text>
                      ) : (
                        <>
                          <MobileRecordList>
                            {budgetTransactions.slice(0, 5).map((transaction) => (
                              <MobileRecordCard
                                key={transaction.id}
                                fields={[
                                  {
                                    label: "Date",
                                    value: new Date(
                                      transaction.date
                                    ).toLocaleDateString(),
                                  },
                                  { label: "Name", value: transaction.name },
                                  { label: "Amount", value: transaction.amount },
                                  {
                                    label: "Payment type",
                                    value: getPaymentTypeName(
                                      transaction.paymentTypeId
                                    ),
                                  },
                                ]}
                              />
                            ))}
                          </MobileRecordList>

                          <Box visibleFrom="md" style={{ overflowX: "auto" }}>
                            <AppTable>
                              <thead>
                                <tr>
                                  <th>Date</th>
                                  <th>Name</th>
                                  <th>Amount</th>
                                  <th>Payment type</th>
                                </tr>
                              </thead>
                              <tbody>
                                {budgetTransactions.slice(0, 5).map((transaction) => (
                                  <tr key={transaction.id}>
                                    <td>
                                      {new Date(transaction.date).toLocaleDateString()}
                                    </td>
                                    <td>{transaction.name}</td>
                                    <td>{transaction.amount}</td>
                                    <td>
                                      {getPaymentTypeName(transaction.paymentTypeId)}
                                    </td>
                                  </tr>
                                ))}
                              </tbody>
                            </AppTable>
                          </Box>
                        </>
                      )}
                    </Stack>
                  </Collapse>
                </Stack>
              </ContentCard>
            );
          })}
        </Stack>
      )}
    </PageLayout>
  );
};
