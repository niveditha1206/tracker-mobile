import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import dayjs from "dayjs";
import { router } from "expo-router";
import { useState } from "react";
import { ActivityIndicator, Pressable } from "react-native";

import { ClassificationDetail } from "@/components/classification-detail";
import { ConfirmDialog } from "@/components/confirm-dialog";
import { NoticeSheet, NOTICES } from "@/components/notice-sheet";
import { TOASTS, useToast } from "@/components/toast";
import { AireText } from "@/components/dashboard/aire-text";
import { Aire } from "@/constants/theme";
import { formatINR } from "@/lib/format";
import { monthKeyOf, toNumber } from "@/lib/month";
import {
  deleteIncomeSources,
  getIncomeSources,
  getIncomeTransactions,
  updateIncomeSources,
} from "@/services/api/income";
import type { IncomeSource } from "@/types/income";

/** The design's "Aire / Source details", backed by the income API. */
export default function SourceDetailScreen({ sourceId }: { sourceId: string }) {
  const queryClient = useQueryClient();
  const showToast = useToast();
  const [dialog, setDialog] = useState<"deactivate" | "delete" | null>(null);
  // After a change: "stay" keeps this screen, "leave" goes back (deleted).
  const [done, setDone] = useState<"stay" | "leave" | null>(null);

  // Same queries as the Income sources screen, so they're usually cached.
  const sources = useQuery({
    queryKey: ["income-sources"],
    queryFn: getIncomeSources,
  });
  const transactions = useQuery({
    queryKey: ["income-transactions"],
    queryFn: getIncomeTransactions,
  });
  const source = sources.data?.find((s) => s.id === sourceId);

  const refresh = () =>
    queryClient.invalidateQueries({ queryKey: ["income-sources"] });
  const setActive = useMutation({
    mutationFn: ({ name, isActive }: { name: string; isActive: boolean }) =>
      updateIncomeSources(sourceId, name, isActive),
    onSuccess: () => {
      refresh();
      setDone("stay");
    },
    onError: () => showToast(TOASTS.saveFailed),
  });
  const remove = useMutation({
    mutationFn: () => deleteIncomeSources(sourceId),
    onSuccess: () => {
      refresh();
      setDone("leave");
    },
    onError: () => showToast(TOASTS.deleteFailed),
  });

  const used = (transactions.data ?? []).filter(
    (t) => t.incomeSourceId === sourceId,
  );
  const thisMonth = dayjs().format("YYYY-MM");
  const earned = used
    .filter((t) => monthKeyOf(t.transactionDate) === thisMonth)
    .reduce((sum, t) => sum + toNumber(t.amount), 0);

  const placeholder = sources.isPending ? (
    <ActivityIndicator color={Aire.blue} accessibilityLabel="Loading source" />
  ) : sources.isError ? (
    <>
      <AireText size={12} color={Aire.danger}>
        Couldn’t load this source.
      </AireText>
      <Pressable
        accessibilityRole="button"
        hitSlop={8}
        onPress={() => sources.refetch()}
      >
        <AireText size={12} weight="medium" color={Aire.blue}>
          Try again
        </AireText>
      </Pressable>
    </>
  ) : (
    <AireText size={12} color={Aire.muted}>
      This source couldn’t be found.
    </AireText>
  );

  return (
    <>
      <ClassificationDetail
        title="Source details"
        placeholder={placeholder}
        content={
          source && {
            name: source.name,
            isActive: source.isActive,
            // Undefined until loaded, so Delete isn't offered too early.
            transactionCount: transactions.isSuccess ? used.length : undefined,
            monthText: transactions.isSuccess
              ? `${formatINR(earned)} earned this month`
              : "Loading this month’s income…",
            editLabel: "Edit source",
            onEdit: () =>
              router.push({
                pathname: "/edit-income-source/[id]",
                params: { id: source.id },
              }),
            onToggleActive: () =>
              source.isActive
                ? setDialog("deactivate")
                : setActive.mutate({ name: source.name, isActive: true }),
            deleteLabel: "Delete source",
            onDelete: () => setDialog("delete"),
            busy: setActive.isPending || remove.isPending,
          }
        }
      />
      <NoticeSheet
        visible={done != null}
        {...NOTICES.done}
        onDone={() => {
          if (done === "leave") router.back();
          setDone(null);
        }}
      />
      {source && (
        <SourceDialogs
          source={source}
          dialog={dialog}
          onClose={() => setDialog(null)}
          onDeactivate={() =>
            setActive.mutate({ name: source.name, isActive: false })
          }
          onDelete={() => remove.mutate()}
        />
      )}
    </>
  );
}

function SourceDialogs({
  source,
  dialog,
  onClose,
  onDeactivate,
  onDelete,
}: {
  source: IncomeSource;
  dialog: "deactivate" | "delete" | null;
  onClose: () => void;
  onDeactivate: () => void;
  onDelete: () => void;
}) {
  return (
    <>
      <ConfirmDialog
        visible={dialog === "deactivate"}
        tone="primary"
        title={`Deactivate “${source.name}”?`}
        subtitle="It won’t appear in new income entries."
        message="Your existing transactions and reports will stay exactly as they are."
        cancelLabel="Keep active"
        confirmLabel="Deactivate source"
        onCancel={onClose}
        onConfirm={() => {
          onClose();
          onDeactivate();
        }}
      />
      <ConfirmDialog
        visible={dialog === "delete"}
        title={`Delete “${source.name}”?`}
        subtitle="No income uses this source."
        message="It will be removed for good. This can’t be undone."
        cancelLabel="Keep source"
        confirmLabel="Delete source"
        onCancel={onClose}
        onConfirm={() => {
          onClose();
          onDelete();
        }}
      />
    </>
  );
}
