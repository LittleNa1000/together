import LiffProvider from "~/providers/liff-provider";

export default function Layout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <LiffProvider>{children}</LiffProvider>;
}
