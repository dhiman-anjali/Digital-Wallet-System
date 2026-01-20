import { useState } from "react";
import { addMoneyApi, transferMoneyApi } from "../api/wallet-api";

export const useWallet = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const addMoney = async (data) => {
    try {
      setLoading(true);
      await addMoneyApi(data);
    } catch (e) {
      setError(e.response?.data?.message || "Error while adding money");
    } finally {
      setLoading(false);
    }
  };

  const transferMoney = async (data) => {
    try {
      setLoading(true);
      await transferMoneyApi(data);
    } catch (e) {
      setError(e.response?.data?.message || "Error while transferring money");
    } finally {
      setLoading(false);
    }
  };

  return { addMoney, transferMoney, loading, error };
};
