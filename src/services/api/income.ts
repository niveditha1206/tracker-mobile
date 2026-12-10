import api from "@/lib/axios";
import type { IncomeSource, IncomeTransaction } from "@/types/income";

export const getIncomeSources = async (): Promise<IncomeSource[]> => {
  const response = await api.get("/api/income-sources");
  if (response.data.success === true) {
    return response.data.data;
  }
  throw new Error(response.data.message);
};

export const createIncomeSources = async (name: string) => {
  const response = await api.post("/api/income-sources", { name });
  if (response.data.success === true) {
    return response.data.data;
  }
  throw new Error(response.data.message);
};

export const updateIncomeSources = async (
  id: string,
  name: string,
  isActive: boolean,
) => {
  const response = await api.put(`/api/income-sources/${id}`, {
    name,
    isActive,
  });
  if (response.data.success === true) {
    return response.data.data;
  }
  throw new Error(response.data.message);
};

export const deleteIncomeSources = async (id: string) => {
  const response = await api.delete(`/api/income-sources/${id}`);
  if (response.data.success === true) {
    return response.data.data;
  }
  throw new Error(response.data.message);
};

export const getIncomeTransactions = async (): Promise<IncomeTransaction[]> => {
  const response = await api.get("/api/income-transactions");
  if (response.data.success === true) {
    return response.data.data;
  }
  throw new Error(response.data.message);
};
