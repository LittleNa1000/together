export interface LocalWallet {
  number: string;
  name: string;
  provider: string;
}

export interface PostbackData {
  action: string;
  transactionId?: string;
}
