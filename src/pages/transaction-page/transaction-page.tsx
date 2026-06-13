import { showNotification } from "@mantine/notifications";
import {
  Box,
  Button,
  Group,
  Select,
  Stack,
  Table,
  Text,
  Tooltip,
} from "@mantine/core";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faPlus, faTrash } from "@fortawesome/free-solid-svg-icons";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useMemo } from "react";
import { routes } from "../../routes";
import { PageLayout } from "../../components/ui/page-layout";
import { PageHeader } from "../../components/ui/page-header";
import { PrimaryButton } from "../../components/ui/form-actions";
import {
  AppTable,
  DataTableCard,
  MobileRecordCard,
  MobileRecordList,
} from "../../components/ui/data-table";
import { EmptyState } from "../../components/ui/empty-state";
import { colors } from "../../styles/design-tokens";
import { useDemoData } from "../../hooks/useDemoData";
import { type DemoTransaction } from "../../services/storageService";

const actionButtonStyles = {
  root: {
    minWidth: 44,
    minHeight: 44,
    paddingInline: 12,
  },
};

export const TransactionListing = () => {
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const budgetFilterParam = searchParams.get("budgetId");
  const budgetFilterId = budgetFilterParam ? Number(budgetFilterParam) : null;

  const {
    budgets,
    transactions,
    deleteTransaction,
    getPaymentTypeName,
    getRecurrenceTypeName,
    getBudgetName,
    getBudgetTransactionsForBudget,
  } = useDemoData();

  const budgetFilterOptions = useMemo(
    () => [
      { value: "all", label: "All budgets" },
      ...budgets.map((budget) => ({
        value: String(budget.id),
        label: budget.name,
      })),
    ],
    [budgets]
  );

  const filteredTransactions = useMemo(() => {
    if (!budgetFilterId || Number.isNaN(budgetFilterId)) {
      return transactions;
    }

    return getBudgetTransactionsForBudget(budgetFilterId);
  }, [
    budgetFilterId,
    getBudgetTransactionsForBudget,
    transactions,
  ]);

  const handleBudgetFilterChange = (value: string | null): void => {
    if (!value || value === "all") {
      setSearchParams({});
      return;
    }

    setSearchParams({ budgetId: value });
  };

  const handleEdit = (id: number): void => {
    navigate(routes.transactionUpdate.replace(":id", id.toString()));
  };

  const handleDelete = (id: number): void => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this transaction?"
    );
    if (!confirmed) return;

    deleteTransaction(id);

    showNotification({
      title: "Success",
      message: "Transaction deleted successfully.",
      color: "green",
    });
  };

  const filterLabel =
    budgetFilterId && !Number.isNaN(budgetFilterId)
      ? getBudgetName(budgetFilterId)
      : null;

  const renderActions = (transaction: DemoTransaction) => (
    <Group gap="xs" wrap="nowrap">
      <Tooltip label="Edit" withArrow position="top">
        <Button
          size="sm"
          variant="subtle"
          onClick={() => handleEdit(transaction.id)}
          styles={{
            root: { ...actionButtonStyles.root, color: colors.text },
          }}
        >
          <FontAwesomeIcon icon={faPencil} />
        </Button>
      </Tooltip>
      <Tooltip label="Delete" withArrow position="top">
        <Button
          size="sm"
          variant="subtle"
          color="red"
          onClick={() => handleDelete(transaction.id)}
          styles={{ root: actionButtonStyles.root }}
        >
          <FontAwesomeIcon icon={faTrash} />
        </Button>
      </Tooltip>
    </Group>
  );

  return (
    <PageLayout>
      <PageHeader
        title="Transactions"
        subtitle={
          filterLabel
            ? `Showing transactions for ${filterLabel}`
            : "View and manage all financial transactions"
        }
        action={
          <PrimaryButton
            onClick={() => navigate(routes.transactionCreate)}
            leftSection={<FontAwesomeIcon icon={faPlus} />}
          >
            New transaction
          </PrimaryButton>
        }
      />

      {budgets.length > 0 ? (
        <Stack gap={4} maw={{ base: "100%", sm: 320 }}>
          <Select
            label="Filter by budget"
            data={budgetFilterOptions}
            value={
              budgetFilterId && !Number.isNaN(budgetFilterId)
                ? String(budgetFilterId)
                : "all"
            }
            onChange={handleBudgetFilterChange}
            allowDeselect={false}
          />
          {filterLabel ? (
            <Text size="sm" c="dimmed">
              Includes budget creation transactions for accurate totals.
            </Text>
          ) : null}
        </Stack>
      ) : null}

      <DataTableCard scrollable={filteredTransactions.length > 0}>
        {filteredTransactions.length === 0 ? (
          <EmptyState
            title="No transactions yet"
            message={
              filterLabel
                ? `No transactions found for ${filterLabel}.`
                : "Create your first transaction to start tracking income and expenses."
            }
          />
        ) : (
          <>
            <MobileRecordList>
              {filteredTransactions.map((transaction) => (
                <MobileRecordCard
                  key={transaction.id}
                  fields={[
                    { label: "Name", value: transaction.name },
                    {
                      label: "Date",
                      value: new Date(transaction.date).toLocaleDateString(),
                    },
                    { label: "Amount", value: transaction.amount },
                    {
                      label: "Payment type",
                      value: getPaymentTypeName(transaction.paymentTypeId),
                    },
                    {
                      label: "Recurrence",
                      value: getRecurrenceTypeName(transaction.recurrenceTypeId),
                    },
                    {
                      label: "Budget",
                      value: getBudgetName(transaction.budgetId),
                    },
                    {
                      label: "Description",
                      value: transaction.description || "—",
                    },
                  ]}
                  actions={renderActions(transaction)}
                />
              ))}
            </MobileRecordList>

            <Box visibleFrom="md">
              <AppTable horizontalSpacing="md" verticalSpacing="sm">
                <Table.Thead>
                  <Table.Tr>
                    <Table.Th ta="left" w={1} px="md">
                      Actions
                    </Table.Th>
                    <Table.Th ta="left">Name</Table.Th>
                    <Table.Th ta="left">Date</Table.Th>
                    <Table.Th ta="right" px="md">
                      Amount
                    </Table.Th>
                    <Table.Th ta="left">Payment type</Table.Th>
                    <Table.Th ta="left">Recurrence</Table.Th>
                    <Table.Th ta="left">Budget</Table.Th>
                    <Table.Th ta="left">Description</Table.Th>
                  </Table.Tr>
                </Table.Thead>
                <Table.Tbody>
                  {filteredTransactions.map((transaction) => (
                    <Table.Tr key={transaction.id}>
                      <Table.Td ta="left" w={1} px="md">
                        {renderActions(transaction)}
                      </Table.Td>
                      <Table.Td ta="left">{transaction.name}</Table.Td>
                      <Table.Td ta="left">
                        {new Date(transaction.date).toLocaleDateString()}
                      </Table.Td>
                      <Table.Td ta="right" px="md">
                        {transaction.amount}
                      </Table.Td>
                      <Table.Td ta="left">
                        {getPaymentTypeName(transaction.paymentTypeId)}
                      </Table.Td>
                      <Table.Td ta="left">
                        {getRecurrenceTypeName(transaction.recurrenceTypeId)}
                      </Table.Td>
                      <Table.Td ta="left">
                        {getBudgetName(transaction.budgetId)}
                      </Table.Td>
                      <Table.Td ta="left">{transaction.description}</Table.Td>
                    </Table.Tr>
                  ))}
                </Table.Tbody>
              </AppTable>
            </Box>
          </>
        )}
      </DataTableCard>
    </PageLayout>
  );
};
