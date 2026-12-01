import {
  UserStatus,
  VerificationStatus,
} from "@/lib/types/enums";

export interface Runner {
  id: string;
  name: string;
  email: string;
  phone: string;
  address: string;
  joinedDate: string;
  /** Raw account state from the API: "active" | "suspended" | ... */
  accountStatus: UserStatus;
  verification: VerificationStatus;
  transportMode: string;
  /** Availability label ("Available" | "Unavailable"), not account state.
   *  Never branch on this for suspension — use accountStatus. */
  status: string;
  balance: number;
  rating: number;
  totalReviews: number;
  tasksCompleted: number;
  totalTasks: number;
}

export interface RunnerTransaction {
  id: string;
  date: string;
  amount: number;
  type: "credit" | "debit";
  description: string;
  status: "completed" | "pending" | "failed";
}

export interface RunnerWallet {
  balance: number;
  totalEarnings: number;
  totalWithdrawals: number;
  pendingAmount: number;
}

export interface RunnerTaskHistory {
  id: string;
  title: string;
  status: "completed" | "active" | "cancelled";
  amount: number;
  date: string;
  requesterName: string;
}
