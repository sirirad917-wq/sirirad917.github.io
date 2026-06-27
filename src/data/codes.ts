export type RedeemCode = {
  code: string;
  reward: string;
  status: "Active" | "Expired" | "Needs verification";
  checkedAt: string;
};

export const redeemCodes: RedeemCode[] = [
  {
    code: "ADD_VERIFIED_CODE",
    reward: "Replace this row with a currently verified official code.",
    status: "Needs verification",
    checkedAt: "2026-06-26"
  }
];
