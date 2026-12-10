import { getMonthlyBalances } from "@/services/api/monthly-balances";
import { useQuery } from "@tanstack/react-query";
import { useState } from "react";

export const useMonthlyBalance = () => {
  const [from, setFrom] = useState<string>("");
  const [to, setTo] = useState<string>("");

  const monthlyBalances = useQuery({
    queryKey: ["monthly-balances", from, to],
    queryFn: () => getMonthlyBalances(from, to),
  });
  return {
    monthlyBalances,
    setFrom,
    setTo,
  };
};
