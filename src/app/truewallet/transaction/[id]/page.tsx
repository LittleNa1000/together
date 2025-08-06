"use client";

import { useState, useEffect } from "react";
import { Clock, CheckCircle, XCircle, Loader2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "~/components/ui/card";
import { Button } from "~/components/ui/button";
import Link from "next/link";
import { useParams } from "next/navigation";
import findTransactionById from "~/server/actions/findTransactionById";
import { type Transaction } from "@prisma/client";

const TransactionApprovalPage = () => {
  const [transaction, setTransaction] = useState<Transaction | null>(null);
  const { id } = useParams<{ id: string }>();

  useEffect(() => {
    async function fetchTransaction() {
      const transactionData = await findTransactionById(id);
      setTransaction(transactionData);
    }

    void fetchTransaction();
  }, []);

  useEffect(() => {
    if (!transaction || transaction.status !== "pending") return;
    const interval = setInterval(() => {
      void pollTransactionStatus(transaction);
    }, 2000);
    return () => clearInterval(interval);
  }, [transaction]);

  const pollTransactionStatus = async (transaction: Transaction) => {
    const latestData = await findTransactionById(id, true);
    if (latestData?.status === transaction.status) return;
    setTransaction((prev) =>
      prev && latestData ? { ...prev, status: latestData.status } : prev,
    );
  };

  const getStatusIcon = () => {
    switch (transaction?.status) {
      case "pending":
        return <Loader2 className="h-8 w-8 animate-spin text-blue-600" />;
      case "approved":
        return <CheckCircle className="h-8 w-8 text-green-600" />;
      case "rejected":
        return <XCircle className="h-8 w-8 text-red-600" />;
      default:
        return <Clock className="h-8 w-8 text-gray-400" />;
    }
  };

  const getStatusText = () => {
    switch (transaction?.status) {
      case "pending":
        return `Waiting for approval`;
      case "approved":
        return "Transaction Completed";
      case "rejected":
        return "Transaction Rejected";
      default:
        return "Unknown Status";
    }
  };

  const getStatusColor = () => {
    switch (transaction?.status) {
      case "pending":
        return "text-blue-600";
      case "approved":
        return "text-green-600";
      case "rejected":
        return "text-red-600";
      default:
        return "text-gray-600";
    }
  };

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("th-TH", {
      style: "currency",
      currency: "THB",
    }).format(amount);
  };

  const formatDateTime = (date: Date) => {
    return date.toLocaleString("th-TH", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-red-50">
      {/* Main Content */}
      <div className="mx-auto max-w-md px-4 py-6">
        {/* Status Card */}
        <Card className="mb-6 border-0 shadow-lg">
          <CardContent className="pt-8 pb-6">
            <div className="text-center">
              <div className="mb-4 flex justify-center">{getStatusIcon()}</div>
              <h2 className={`mb-2 text-xl font-semibold ${getStatusColor()}`}>
                {getStatusText()}
              </h2>
              {transaction?.status === "pending" && (
                <p className="text-sm text-gray-500">
                  Your transaction is protected by Together
                </p>
              )}
              {transaction?.status === "approved" && (
                <p className="text-sm text-green-600">
                  Your transaction has been successfully completed
                </p>
              )}
              {transaction?.status === "rejected" && (
                <p className="text-sm text-red-600">
                  Your transaction was not approved
                </p>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Transaction Details */}
        <Card className="border-0 shadow-lg">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg text-gray-800">
              Transaction Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Amount */}
            <div className="flex items-center justify-between border-b border-gray-100 py-3">
              <span className="text-gray-600">Amount</span>
              <span className="text-lg font-semibold text-gray-800">
                {formatAmount(transaction?.amount ?? 0)}
              </span>
            </div>

            {/* From */}
            <div className="flex items-center justify-between border-b border-gray-100 py-3">
              <span className="text-gray-600">From</span>
              <span className="font-medium text-gray-800">
                {transaction?.from}
              </span>
            </div>

            {/* To */}
            <div className="flex items-center justify-between border-b border-gray-100 py-3">
              <span className="text-gray-600">To</span>
              <span className="font-medium text-gray-800">
                {transaction?.to}
              </span>
            </div>

            {/* Provider */}
            <div className="flex items-center justify-between border-b border-gray-100 py-3">
              <span className="text-gray-600">Provider</span>
              <span className="font-medium text-gray-800">
                {transaction?.provider}
              </span>
            </div>

            {/* Transaction ID */}
            <div className="flex items-center justify-between border-b border-gray-100 py-3">
              <span className="text-gray-600">Transaction ID</span>
              <span className="font-mono text-sm text-gray-600">
                {transaction?.transactionId}
              </span>
            </div>

            {/* Device */}
            {transaction?.device && (
              <div className="flex items-center justify-between border-b border-gray-100 py-3">
                <span className="text-gray-600">Device</span>
                <span className="text-gray-800">{transaction.device}</span>
              </div>
            )}

            {/* Location */}
            {transaction?.location && (
              <div className="flex items-center justify-between border-b border-gray-100 py-3">
                <span className="text-gray-600">Location</span>
                <span className="text-gray-800">{transaction.location}</span>
              </div>
            )}

            {/* Created At */}
            {transaction?.createdAt && (
              <div className="flex items-center justify-between py-3">
                <span className="text-gray-600">Created</span>
                <span className="text-gray-800">
                  {formatDateTime(transaction.createdAt)}
                </span>
              </div>
            )}
          </CardContent>
        </Card>

        <div className="mt-6 text-center">
          Together, your family’s finances <br />
          always stay safe.
        </div>

        <div className="mt-6">
          <Link href="/truewallet">
            <Button className="w-full rounded-xl bg-red-600 py-3 font-medium text-white shadow-lg hover:bg-red-700">
              Back to Main Menu
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default TransactionApprovalPage;
