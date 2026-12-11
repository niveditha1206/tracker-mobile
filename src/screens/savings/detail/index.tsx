import { router } from "expo-router";
import { useState } from "react";

import { ConfirmDialog } from "@/components/confirm-dialog";
import { NoticeSheet, NOTICES } from "@/components/notice-sheet";
import { TransactionDetail } from "@/components/transaction-detail";
import { formatINRString } from "@/lib/format";
import { formatFullDay } from "@/lib/month";
import { SAMPLE_SAVINGS_CONTRIBUTIONS } from "@/screens/savings/sample-data";

/** The design's "Aire / Savings detail": one contribution, with edit and delete. */
export default function SavingsDetailScreen({ contributionId }: { contributionId: string }) {
  // Sample data until the screen is wired to the API.
  const contribution = SAMPLE_SAVINGS_CONTRIBUTIONS.find((c) => c.id === contributionId);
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
        missingText="This savings entry couldn’t be found."
        content={
          contribution && {
            kind: "SAVINGS",
            amount: formatINRString(contribution.amount),
            title: contribution.name,
            subtitle: `${formatFullDay(contribution.transactionDate)} · Manually recorded`,
            rows: [
              { label: "Goal", value: contribution.goal.name },
              { label: "Date", value: formatFullDay(contribution.transactionDate) },
              { label: "Entry type", value: "Manual" },
            ],
            notes: contribution.notes,
            editLabel: "Edit savings",
            onEdit: () =>
              router.push({
                pathname: "/edit-savings/[id]",
                params: { id: contribution.id },
              }),
            deleteLabel: "Delete savings",
            onDelete: () => setConfirmingDelete(true),
          }
        }
      />
      {contribution && (
        <ConfirmDialog
          visible={confirmingDelete}
          title="Delete this savings entry?"
          subtitle={`${contribution.name} · ${formatINRString(contribution.amount)}`}
          message={`This takes it off ${contribution.goal.name} and your total set aside. This can’t be undone.`}
          cancelLabel="Keep entry"
          confirmLabel="Delete entry"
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
