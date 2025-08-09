"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import { Input } from "~/components/ui/input";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "~/components/ui/form";
import { Wallet, ArrowUp } from "lucide-react";
import { zodResolver } from "@hookform/resolvers/zod";
import { UAParser } from "ua-parser-js";
import { localStorageUtil } from "~/lib/localStorage";
import type { LocalWallet } from "~/lib/types";
import { useRouter } from "next/navigation";
import { getCoords } from "~/lib/utils";
import { transferSchema, WALLET_BALANCE } from "~/lib/schemas";
import type z from "zod";
import flagAndCreateTransaction from "~/server/actions/flagAndCreateTransaction";

type TransferFormData = z.infer<typeof transferSchema>;

export default function TransferMoneyPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const router = useRouter();

  const form = useForm<TransferFormData>({
    resolver: zodResolver(transferSchema),
    defaultValues: {
      phoneNumber: "",
      amount: "",
      message: "",
    },
  });

  const onSubmit = async (data: TransferFormData) => {
    setIsSubmitting(true);

    try {
      const wallet = localStorageUtil.get<LocalWallet>("trueWallet");
      if (!wallet) throw new Error("Wallet not found");

      // const { coords } = await getCoords();
      const parser = new UAParser(navigator.userAgent);

      const transaction = await flagAndCreateTransaction(
        parseFloat(data.amount),
        wallet.number,
        data.phoneNumber,
        wallet.provider,
        ``,
        parser.getDevice().model,
        data.message,
      );

      router.push("/truewallet/transaction/" + transaction.transactionId);

      form.reset();
    } catch (error) {
      console.error("Transfer failed:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const formatPhoneNumber = (value: string) => {
    // Remove all non-digit characters
    const digits = value.replace(/\D/g, "");

    // Format as 0xx-xxx-xxxx
    if (digits.length <= 3) {
      return digits;
    } else if (digits.length <= 6) {
      return `${digits.slice(0, 3)}-${digits.slice(3)}`;
    } else {
      return `${digits.slice(0, 3)}-${digits.slice(3, 6)}-${digits.slice(6, 10)}`;
    }
  };

  const handlePhoneNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatPhoneNumber(e.target.value);
    form.setValue("phoneNumber", formatted);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="mx-auto max-w-md pt-8">
        <Card className="border-0 shadow-xl">
          <CardHeader className="border-b border-gray-100 bg-white">
            <CardTitle className="text-center text-xl font-semibold text-gray-900">
              Transfer Money
            </CardTitle>
          </CardHeader>

          <CardContent className="space-y-6 p-6">
            <Form {...form}>
              <div className="space-y-6">
                {/* To TrueMoney account section */}
                <div className="space-y-4">
                  <h3 className="font-medium text-gray-900">
                    To TrueMoney account
                  </h3>

                  <FormField
                    control={form.control}
                    name="phoneNumber"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm text-gray-600">
                          Receiver&apos;s phone number
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="0xx-xxx-xxxx"
                            className="h-12 text-lg"
                            onChange={handlePhoneNumberChange}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="amount"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm text-gray-600">
                          Amount
                        </FormLabel>
                        <FormControl>
                          <div className="relative">
                            <span className="absolute top-1/2 left-3 -translate-y-1/2 transform text-gray-500">
                              ฿
                            </span>
                            <Input
                              {...field}
                              type="number"
                              step="0.01"
                              min="0"
                              max="1000"
                              placeholder="00.00"
                              className="h-12 pl-8 text-lg"
                            />
                          </div>
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={form.control}
                    name="message"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-sm text-gray-600">
                          Message (Optional)
                        </FormLabel>
                        <FormControl>
                          <Input
                            {...field}
                            placeholder="Enter a message to the receiver"
                            className="h-12 text-lg"
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                {/* Transfer from section */}
                <div className="space-y-4">
                  <h3 className="font-medium text-gray-900">Transfer from</h3>

                  <div className="flex items-center justify-between rounded-lg bg-[#FE8724]/20 p-4">
                    <div className="flex items-center space-x-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#FE8724]">
                        <Wallet className="h-5 w-5 text-black" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">My Wallet</p>
                        <p className="text-sm text-gray-600">
                          ฿ {WALLET_BALANCE.toFixed(2)}
                        </p>
                      </div>
                    </div>
                    {/* <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      className="border-orange-300 text-orange-600 hover:bg-orange-50"
                    >
                      <ArrowUp className="mr-1 h-4 w-4" />
                      Top Up
                    </Button> */}
                  </div>
                </div>

                {/* Transfer button */}
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  onClick={form.handleSubmit(onSubmit)}
                  className="h-12 w-full rounded-full bg-[#FE8724] text-lg font-medium text-white hover:bg-[#FE8724]/50"
                >
                  {isSubmitting ? "Processing..." : "Transfer"}
                </Button>
              </div>
            </Form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
