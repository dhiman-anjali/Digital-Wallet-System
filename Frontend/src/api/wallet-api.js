import { apiClient } from "./client";
import { generateIdempotencyKey } from "../utils/idempotency";

export const addMoneyApi = (payload) =>
  apiClient.post("/wallet/add-money", payload, {
    headers: {
      "x-idempotency-key": generateIdempotencyKey()
    }
  });

export const transferMoneyApi = (payload) =>
  apiClient.post("/wallet/transfer", payload, {
    headers: {
      "x-idempotency-key": generateIdempotencyKey()
    }
  });
