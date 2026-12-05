export type EftBankDetails = {
  bankName: string;
  accountHolder: string;
  accountNumber: string;
  accountType: string;
  branchCode: string;
};

export function isEftBankDetailsComplete(details: unknown): details is EftBankDetails;
export function getEftPaymentReference(order: unknown): string | null;
