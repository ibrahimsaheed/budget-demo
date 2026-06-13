import { useState } from "react";
import {
  Box,
  Button,
  Divider,
  Group,
  Modal,
  Stack,
  Text,
} from "@mantine/core";
import { useDisclosure, useMediaQuery } from "@mantine/hooks";
import { DatePicker } from "@mantine/dates";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faPencil, faPlus } from "@fortawesome/free-solid-svg-icons";
import { useNavigate } from "react-router-dom";
import { createStyles } from "@mantine/emotion";
import { PageLayout } from "../../components/ui/page-layout";
import { PageHeader } from "../../components/ui/page-header";
import { ContentCard } from "../../components/ui/content-card";
import { EmptyState } from "../../components/ui/empty-state";
import { colors } from "../../styles/design-tokens";
import { useDemoData } from "../../hooks/useDemoData";
import { type DemoTransaction } from "../../services/storageService";
import { routes } from "../../routes";

const formatCalendarDateKey = (date: Date): string =>
  date.toLocaleDateString("en-CA");

const formatDisplayDate = (date: Date): string =>
  date.toLocaleDateString(undefined, {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

const formatAmount = (amount: number): string => {
  const formatted = `$${Math.abs(amount).toFixed(2)}`;
  return amount >= 0 ? `+${formatted}` : `-${formatted}`;
};

const getAmountColor = (amount: number): string =>
  amount >= 0 ? "teal" : "red";

type TransactionDayOverviewProps = {
  transaction: DemoTransaction;
  paymentTypeName: string;
  budgetName: string;
  onEdit: (id: number) => void;
};

const TransactionDayOverview = ({
  transaction,
  paymentTypeName,
  budgetName,
  onEdit,
}: TransactionDayOverviewProps) => {
  const description = transaction.description?.trim();

  return (
    <Stack gap="sm">
      <Group justify="space-between" align="flex-start" wrap="nowrap">
        <Text fw={600} size="sm" style={{ flex: 1 }}>
          {transaction.name}
        </Text>
        <Text fw={700} size="sm" c={getAmountColor(transaction.amount)}>
          {formatAmount(transaction.amount)}
        </Text>
      </Group>

      <Stack gap={4}>
        <Text size="sm" c="dimmed">
          Payment type: {paymentTypeName}
        </Text>
        <Text size="sm" c="dimmed">
          Budget: {budgetName}
        </Text>
        {description ? (
          <Text size="sm" c="dimmed">
            Description: {description}
          </Text>
        ) : null}
      </Stack>

      <Group justify="flex-end">
        <Button
          size="sm"
          variant="light"
          leftSection={<FontAwesomeIcon icon={faPencil} />}
          styles={{
            root: {
              backgroundColor: colors.cardLight,
              color: colors.text,
              minHeight: 44,
              "&:hover": {
                backgroundColor: colors.cardDark,
                color: colors.white,
              },
            },
          }}
          onClick={() => onEdit(transaction.id)}
        >
          Edit
        </Button>
      </Group>
    </Stack>
  );
};

export const CalendarListing = () => {
  const {
    transactions,
    getPaymentTypeName,
    getBudgetName,
  } = useDemoData();
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [selectedTransactions, setSelectedTransactions] = useState<
    DemoTransaction[]
  >([]);
  const [opened, { open, close }] = useDisclosure(false);
  const navigate = useNavigate();
  const isMobile = useMediaQuery("(max-width: 48em)");
  const { classes } = useCalendarStyles();

  const handleDateChange = (date: Date | null): void => {
    if (!date) return;

    const formattedDate = formatCalendarDateKey(date);
    const matchedTransactions = transactions.filter(
      (transaction) =>
        formatCalendarDateKey(new Date(transaction.date)) === formattedDate
    );

    setSelectedDate(date);
    setSelectedTransactions(matchedTransactions);
    open();
  };

  const handleClose = (): void => {
    close();
  };

  const handleEdit = (id: number): void => {
    close();
    navigate(routes.transactionUpdate.replace(":id", id.toString()));
  };

  const handleAddTransaction = (): void => {
    if (!selectedDate) return;

    close();
    navigate(
      `${routes.transactionCreate}?date=${formatCalendarDateKey(selectedDate)}`
    );
  };

  const transactionDates = new Set(
    transactions.map((transaction) =>
      formatCalendarDateKey(new Date(transaction.date))
    )
  );

  return (
    <PageLayout size="sm">
      <PageHeader title="Calendar" subtitle="Browse transactions by date" />

      <ContentCard>
        {transactions.length === 0 ? (
          <EmptyState
            title="No transactions yet"
            message="Add transactions to see them highlighted on the calendar."
          />
        ) : (
          <Box className={classes.calendarWrapper}>
            <DatePicker
              onChange={handleDateChange}
              size={isMobile ? "sm" : "md"}
              classNames={{
                calendarHeader: classes.calendarHeader,
                monthCell: classes.monthCell,
                day: classes.day,
              }}
              renderDay={(date) => {
                const day = date.getDate();
                const formatted = formatCalendarDateKey(date);
                const isTransactionDate = transactionDates.has(formatted);

                return (
                  <div
                    className={classes.dayCell}
                    style={{
                      backgroundColor: isTransactionDate
                        ? colors.cardDark
                        : undefined,
                      color: isTransactionDate ? colors.white : colors.text,
                      fontWeight: isTransactionDate ? 600 : 400,
                    }}
                  >
                    {day}
                  </div>
                );
              }}
            />
          </Box>
        )}
      </ContentCard>

      <Modal
        opened={opened}
        onClose={handleClose}
        title={
          selectedDate
            ? formatDisplayDate(selectedDate)
            : "Transactions"
        }
        centered={!isMobile}
        fullScreen={isMobile}
        radius={isMobile ? 0 : "lg"}
        padding={isMobile ? "md" : "xl"}
      >
        {selectedTransactions.length === 0 ? (
          <Stack gap="md">
            <Text size="sm" c="dimmed">
              No transactions on this date.
            </Text>
            <Button
              fullWidth={isMobile}
              leftSection={<FontAwesomeIcon icon={faPlus} />}
              styles={{
                root: {
                  backgroundColor: colors.text,
                  color: colors.white,
                  minHeight: 44,
                  "&:hover": {
                    backgroundColor: colors.cardDark,
                  },
                },
              }}
              onClick={handleAddTransaction}
            >
              Add transaction
            </Button>
          </Stack>
        ) : (
          <Stack gap="md">
            {selectedTransactions.map((transaction, index) => (
              <Stack key={transaction.id} gap="md">
                {index > 0 ? <Divider /> : null}
                <TransactionDayOverview
                  transaction={transaction}
                  paymentTypeName={getPaymentTypeName(transaction.paymentTypeId)}
                  budgetName={getBudgetName(transaction.budgetId)}
                  onEdit={handleEdit}
                />
              </Stack>
            ))}
          </Stack>
        )}
      </Modal>
    </PageLayout>
  );
};

const useCalendarStyles = createStyles((theme) => ({
  calendarWrapper: {
    width: "100%",
    maxWidth: "100%",
    overflow: "hidden",
    "& .mantine-DatePicker-root": {
      width: "100%",
    },
    "& .mantine-DatePicker-calendarHeader": {
      maxWidth: "100%",
    },
    "& .mantine-DatePicker-month": {
      width: "100%",
    },
    "& table": {
      width: "100%",
      tableLayout: "fixed",
    },
  },
  calendarHeader: {
    maxWidth: "100%",
  },
  monthCell: {
    padding: 2,
    [`@media (max-width: ${theme.breakpoints.sm})`]: {
      padding: 1,
    },
  },
  day: {
    width: "100%",
    height: "auto",
    aspectRatio: "1",
    fontSize: theme.fontSizes.sm,
    [`@media (max-width: ${theme.breakpoints.sm})`]: {
      fontSize: theme.fontSizes.xs,
    },
  },
  dayCell: {
    width: "100%",
    height: "100%",
    minHeight: 32,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    borderRadius: "50%",
    [`@media (max-width: ${theme.breakpoints.sm})`]: {
      minHeight: 28,
    },
  },
}));
