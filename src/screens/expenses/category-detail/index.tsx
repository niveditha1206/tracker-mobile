import { router } from "expo-router";
import { useState } from "react";

import { ClassificationDetail } from "@/components/classification-detail";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { NoticeSheet, NOTICES } from "@/components/notice-sheet";
import { AireText } from "@/components/dashboard/aire-text";
import { Aire } from "@/constants/theme";
import { formatINR } from "@/lib/format";
import { toNumber } from "@/lib/month";
import {
  SAMPLE_EXPENSE_CATEGORIES,
  SAMPLE_EXPENSES,
  SAMPLE_MONTH,
} from "@/screens/expenses/sample-data";
import { expensesInMonth } from "@/screens/expenses/selectors";

/** The design's "Aire / Category details". */
export default function CategoryDetailScreen({ categoryId }: { categoryId: string }) {
  // Sample data until there's an expense categories API. Active state is held
  // here so Deactivate/Reactivate have a visible effect.
  const category = SAMPLE_EXPENSE_CATEGORIES.find((c) => c.id === categoryId);
  const [isActive, setIsActive] = useState(category?.isActive ?? true);
  const [dialog, setDialog] = useState<"deactivate" | "delete" | null>(null);
  // After a change: "stay" keeps this screen, "leave" goes back (deleted).
  const [done, setDone] = useState<"stay" | "leave" | null>(null);

  const used = SAMPLE_EXPENSES.filter((e) => e.categoryId === categoryId);
  const spent = expensesInMonth(used, SAMPLE_MONTH).reduce(
    (sum, e) => sum + toNumber(e.amount),
    0,
  );

  return (
    <>
      <ClassificationDetail
        title="Category details"
        placeholder={
          <AireText size={12} color={Aire.muted}>
            This category couldn’t be found.
          </AireText>
        }
        content={
          category && {
            name: category.name,
            isActive,
            transactionCount: used.length,
            monthText: `${formatINR(spent)} spent this month`,
            editLabel: "Edit category",
            onEdit: () =>
              router.push({
                pathname: "/edit-expense-category/[id]",
                params: { id: category.id },
              }),
            // Not wired to the API yet: update the category's isActive here.
            onToggleActive: () => {
              if (isActive) {
                setDialog("deactivate");
              } else {
                setIsActive(true);
                setDone("stay");
              }
            },
            deleteLabel: "Delete category",
            onDelete: () => setDialog("delete"),
          }
        }
      />
      {category && (
        <>
          <ConfirmDialog
            visible={dialog === "deactivate"}
            tone="primary"
            title={`Deactivate “${category.name}”?`}
            subtitle="It won’t appear in new expense entries."
            message="Your existing transactions and reports will stay exactly as they are."
            cancelLabel="Keep active"
            confirmLabel="Deactivate category"
            onCancel={() => setDialog(null)}
            onConfirm={() => {
              setDialog(null);
              setIsActive(false);
              setDone("stay");
            }}
          />
          <ConfirmDialog
            visible={dialog === "delete"}
            title={`Delete “${category.name}”?`}
            subtitle="No expenses use this category."
            message="It will be removed for good. This can’t be undone."
            cancelLabel="Keep category"
            confirmLabel="Delete category"
            onCancel={() => setDialog(null)}
            // Not wired to the API yet: delete the category here.
            onConfirm={() => {
              setDialog(null);
              setDone("leave");
            }}
          />
        </>
      )}
      <NoticeSheet
        visible={done != null}
        {...NOTICES.done}
        onDone={() => {
          if (done === "leave") router.back();
          setDone(null);
        }}
      />
    </>
  );
}
