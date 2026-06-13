export const PAYMENT_TYPE_OPTIONS = [
  { id: 1, label: "Debit card" },
  { id: 2, label: "Credit card" },
  { id: 3, label: "Cash" },
] as const;

export const RECURRENCE_TYPE_OPTIONS = [
  { id: 1, label: "No Recurrence" },
  { id: 2, label: "Weekly" },
  { id: 3, label: "Bi-Weekly" },
  { id: 4, label: "Monthly" },
  { id: 5, label: "Yearly" },
] as const;

export const getPaymentTypeLabel = (paymentTypeId: number): string => {
  const match = PAYMENT_TYPE_OPTIONS.find((option) => option.id === paymentTypeId);
  return match?.label ?? String(paymentTypeId);
};

export const getRecurrenceTypeLabel = (recurrenceTypeId: number): string => {
  const match = RECURRENCE_TYPE_OPTIONS.find(
    (option) => option.id === recurrenceTypeId
  );
  return match?.label ?? String(recurrenceTypeId);
};
