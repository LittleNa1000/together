import z from "zod";

export const WALLET_BALANCE = 100000;

export const transferSchema = z.object({
  phoneNumber: z
    .string()
    .min(1, "Phone number is required")
    .regex(
      /^0\d{2}-\d{3}-\d{4}$/,
      "Phone number must be in format 0xx-xxx-xxxx",
    ),
  amount: z
    .string()
    .min(1, "Amount is required")
    .refine((val) => {
      const num = parseFloat(val);
      return !isNaN(num) && num > 0;
    }, "Amount must be a positive number")
    .refine((val) => {
      const num = parseFloat(val);
      return num <= WALLET_BALANCE; // Current wallet balance
    }, "Insufficient balance in wallet"),
  message: z.string().optional(),
});
