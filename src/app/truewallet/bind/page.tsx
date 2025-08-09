import BindTrueWalletAccount from "~/components/truewallet/bind-account";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  const resolvedSearchParams = await searchParams;
  const userId = Array.isArray(resolvedSearchParams.userId)
    ? resolvedSearchParams.userId[0]
    : resolvedSearchParams.userId;
  const name = Array.isArray(resolvedSearchParams.name)
    ? resolvedSearchParams.name[0]
    : resolvedSearchParams.name;
  return <BindTrueWalletAccount userId={userId} name={name} />;
}
