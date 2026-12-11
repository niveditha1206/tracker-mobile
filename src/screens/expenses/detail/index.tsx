import { router } from "expo-router";
import { useState } from "react";

import { ConfirmDialog } from "@/components/confirm-dialog";
import { NoticeSheet, NOTICES } from "@/components/notice-sheet";
import { TransactionDetail } from "@/components/transaction-detail";
import { formatINRString } from "@/lib/format";
import { formatFullDay } from "@/lib/month";
import { SAMPLE_EXPENSES } from "@/screens/expenses/sample-data";

/** The design's "Aire / Expense detail": one expense, with edit and delete. */
export default function ExpenseDetailScreen({ expenseId }: { expenseId: string }) {
  // Sample data until the screen is wired to the API.
  const expense = SAMPLE_EXPENSES.find((e) => e.id === expenseId);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleted, setDeleted] = useState(false);

  // Not wired to the API yet: call the delete endpoint here.
  const onDelete = () => {
    setConfirmingDelete(false);
    setDeleted(true);
  };

  return (
    <>
      <TransactionDetail
        missingText="This expense couldn’t be found."
        content={
          expense && {
            kind: "EXPENSE",
            amount: `− ${formatINRString(expense.amount)}`,
            title: expense.title,
            subtitle: `${formatFullDay(expense.transactionDate)} · Manually recorded`,
            rows: [
              { label: "Category", value: expense.category.name },
              { label: "Date", value: formatFullDay(expense.transactionDate) },
              {
                label: "Payment method",
                value: expense.paymentMethod ?? "Not recorded",
              },
            ],
            notes: expense.notes,
            editLabel: "Edit expense",
            onEdit: () =>
              router.push({
                pathname: "/edit-expense/[id]",
                params: { id: expense.id },
              }),
            deleteLabel: "Delete expense",
            onDelete: () => setConfirmingDelete(true),
          }
        }
      />
      {expense && (
        <ConfirmDialog
          visible={confirmingDelete}
          title="Delete this expense?"
          subtitle={`${expense.title} · ${formatINRString(expense.amount)}`}
          message="This removes the entry and updates your balance. This can’t be undone."
          cancelLabel="Keep expense"
          confirmLabel="Delete expense"
          onCancel={() => setConfirmingDelete(false)}
          onConfirm={onDelete}
        />
      )}
      <NoticeSheet
        visible={deleted}
        {...NOTICES.done}
        onDone={() => {
          setDeleted(false);
          router.back();
        }}
      />
    </>
  );
}
