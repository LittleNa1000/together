export interface LocalWallet {
  number: string;
  name: string;
  provider: string;
  balance: number;
}

export interface PostbackData {
  action: string;
  transactionId?: string;
}
