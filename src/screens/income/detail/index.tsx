import { router } from "expo-router";
import { useState } from "react";

import { ConfirmDialog } from "@/components/confirm-dialog";
import { NoticeSheet, NOTICES } from "@/components/notice-sheet";
import { TransactionDetail } from "@/components/transaction-detail";
import { formatINRString } from "@/lib/format";
import { formatFullDay } from "@/lib/month";
import { SAMPLE_INCOME_TRANSACTIONS } from "@/screens/income/sample-data";

/** The design's "Aire / Income detail": one income entry, with edit and delete. */
export default function IncomeDetailScreen({ transactionId }: { transactionId: string }) {
  // Sample data until the screen is wired to the API.
  const transaction = SAMPLE_INCOME_TRANSACTIONS.find((t) => t.id === transactionId);
  const [confirmingDelete, setConfirmingDelete] = useState(false);
  const [deleted, setDeleted] = useState(false);

  // Not wired to the API yet: call DELETE /api/income-transactions/:id here.
  const onDelete = () => {
    setConfirmingDelete(false);
    setDeleted(true);
  };

  // Income has no separate title: the note doubles as one (as in the Income
  // history list), so it isn't repeated under NOTES.
  const note = transaction?.notes?.trim();
  const title = note || transaction?.incomeSource.name || "";

  return (
    <>
      <TransactionDetail
        missingText="This income entry couldn’t be found."
        content={
          transaction && {
            kind: "INCOME",
            amount: `+ ${formatINRString(transaction.amount)}`,
            title,
            subtitle: `${formatFullDay(transaction.transactionDate)} · Manually recorded`,
            rows: [
              { label: "Source", value: transaction.incomeSource.name },
              { label: "Date", value: formatFullDay(transaction.transactionDate) },
              { label: "Entry type", value: "Manual" },
            ],
            editLabel: "Edit income",
            onEdit: () =>
              router.push({
                pathname: "/edit-income/[id]",
                params: { id: transaction.id },
              }),
            deleteLabel: "Delete income",
            onDelete: () => setConfirmingDelete(true),
          }
        }
      />
      {transaction && (
        <ConfirmDialog
          visible={confirmingDelete}
          title="Delete this income?"
          subtitle={`${title} · ${formatINRString(transaction.amount)}`}
          message="This removes the entry and updates your balance. This can’t be undone."
          cancelLabel="Keep income"
          confirmLabel="Delete income"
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
