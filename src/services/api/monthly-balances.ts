import api from "@/lib/axios";
import type { MonthlyBalance } from "@/types/monthly-balances";

export const getMonthlyBalances = async (
  from?: string,
  to?: string,
): Promise<MonthlyBalance[]> => {
  const response = await api.get("/api/monthly-balances", {
    params: {
      from,
      to,
    },
  });
  if (response.data.success === true) {
    return response.data.data;
  }
  throw new Error(response.data.message);
};
