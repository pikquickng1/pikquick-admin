import { UserStatus } from "@/lib/types/enums";

export type RequesterAccountStatus = UserStatus;

export interface Requester {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  joinedDate: string;
  /** Raw account state from the API: "active" | "suspended" | ... */
  accountStatus: RequesterAccountStatus;
  /** Display label only. The API collapses "suspended" into "Inactive", so
   *  never branch on this — use accountStatus. */
  status: string;
  balance: number;
  tasksPosted: number;
}

export interface RequesterTransaction {
  id: string;
  date: string;
  amount: number;
  type: "credit" | "debit";
  description: string;
  status: "completed" | "pending" | "failed";
}

export interface RequesterWallet {
  balance: number;
  totalDeposits: number;
  totalWithdrawals: number;
  pendingAmount: number;
  recentTransactions?: RequesterTransaction[];
}

export interface RequesterTaskHistory {
  id: string;
  title: string;
  status: "completed" | "active" | "cancelled";
  amount: number;
  date: string;
}
