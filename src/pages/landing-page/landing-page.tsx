import { Box, SimpleGrid, Stack, Text, Title } from "@mantine/core";
import { PageLayout } from "../../components/ui/page-layout";
import { PageHeader } from "../../components/ui/page-header";
import { StatCard } from "../../components/ui/stat-card";
import {
  AppTable,
  DataTableCard,
  MobileRecordCard,
  MobileRecordList,
} from "../../components/ui/data-table";
import { DemoEmptyActions } from "../../components/ui/demo-empty-actions";
import { EmptyState } from "../../components/ui/empty-state";
import { colors, typography } from "../../styles/design-tokens";
import { useDemoData } from "../../hooks/useDemoData";
import { useUser } from "../../authentication/use-auth";

export const LandingPage = () => {
  const user = useUser();
  const welcomeTitle = `Welcome, ${user.firstName}`;
  const {
    budgets,
    startingAmount,
    spent,
    remaining,
    recentTransactions,
    getPaymentTypeName,
  } = useDemoData();

  if (budgets.length === 0) {
    return (
      <PageLayout>
        <PageHeader
          title={welcomeTitle}
          subtitle="Overview of your budgets and recent activity"
        />
        <DataTableCard scrollable={false}>
          <EmptyState
            title="No budgets yet"
            message="Create your first budget or load sample data to explore the app."
          >
            <DemoEmptyActions />
          </EmptyState>
        </DataTableCard>
      </PageLayout>
    );
  }

  const quickOverview: {
    label: string;
    value: string;
    variant: "dark" | "light";
  }[] = [
    {
      label: "Starting amount",
      value: `$${startingAmount.toFixed(2)}`,
      variant: "dark",
    },
    {
      label: "Spent",
      value: `$${spent.toFixed(2)}`,
      variant: "light",
    },
    {
      label: "Remaining",
      value: `$${remaining.toFixed(2)}`,
      variant: "dark",
    },
  ];

  return (
    <PageLayout>
      <PageHeader
        title={welcomeTitle}
        subtitle="Overview of your budgets and recent activity"
      />

      <SimpleGrid cols={{ base: 1, sm: 3 }} spacing="md">
        {quickOverview.map((item) => (
          <StatCard
            key={item.label}
            label={item.label}
            value={item.value}
            variant={item.variant}
          />
        ))}
      </SimpleGrid>

      <Stack gap="md">
        <Title
          order={3}
          style={{
            letterSpacing: typography.headingLetterSpacing,
            color: colors.text,
          }}
        >
          Recent transactions
        </Title>
        <DataTableCard scrollable={recentTransactions.length > 0}>
          {recentTransactions.length === 0 ? (
            <EmptyState
              title="No transactions yet"
              message="Add a transaction to see your recent activity here."
            />
          ) : (
            <>
              <MobileRecordList>
                {recentTransactions.map((transaction) => (
                  <MobileRecordCard
                    key={transaction.id}
                    fields={[
                      {
                        label: "Date",
                        value: transaction.date
                          ? new Date(transaction.date).toLocaleDateString()
                          : "N/A",
                      },
                      { label: "Name", value: transaction.name },
                      {
                        label: "Amount",
                        value: (
                          <Text fw={600} size="sm">
                            {transaction.amount}
                          </Text>
                        ),
                      },
                      {
                        label: "Payment type",
                        value: (
                          <Text size="sm" c="dimmed">
                            {getPaymentTypeName(transaction.paymentTypeId)}
                          </Text>
                        ),
                      },
                    ]}
                  />
                ))}
              </MobileRecordList>

              <Box visibleFrom="md">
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
                    {recentTransactions.map((transaction) => (
                      <tr key={transaction.id}>
                        <td>
                          {transaction.date
                            ? new Date(transaction.date).toLocaleDateString()
                            : "N/A"}
                        </td>
                        <td>{transaction.name}</td>
                        <td>
                          <Text fw={600} size="sm">
                            {transaction.amount}
                          </Text>
                        </td>
                        <td>
                          <Text size="sm" c="dimmed">
                            {getPaymentTypeName(transaction.paymentTypeId)}
                          </Text>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </AppTable>
              </Box>
            </>
          )}
        </DataTableCard>
      </Stack>
    </PageLayout>
  );
};
