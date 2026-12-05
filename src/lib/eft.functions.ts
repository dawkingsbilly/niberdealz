import { createServerFn } from "@tanstack/react-start";
import { readEftBankDetails } from "./eft-config.js";

/** Public: return bank transfer details only after every server-side value is configured. */
export const getEftBankDetails = createServerFn({ method: "GET" }).handler(() =>
  readEftBankDetails(process.env),
);
