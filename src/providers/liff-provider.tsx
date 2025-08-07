"use client";
import { liff, type Liff } from "@line/liff";
import {
  useState,
  useEffect,
  createContext,
  useContext,
  type ReactNode,
} from "react";
import { usePathname } from "next/navigation";
import findOrCreateUser from "~/server/actions/findOrCreateUser";
import type { User } from "@prisma/client";

interface LiffContextProps {
  liff: Liff | null;
  liffError: string | null;
  lineProfile: LineProfile | null;
  accessToken: string | null;
  user: User | null;
  updateUser: (data: Partial<User>) => void;
}

export interface LineProfile {
  displayName: string;
  pictureUrl?: string;
  userId: string;
  statusMessage?: string;
}

const LiffContext = createContext<LiffContextProps>({
  liff: null,
  liffError: null,
  lineProfile: null,
  accessToken: null,
  user: null,
  updateUser: () => null,
});

export default function Layout({ children }: { children: ReactNode }) {
  const [liffObject, setLiffObject] = useState<Liff | null>(null);
  const [liffError, setLiffError] = useState<string | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [lineProfile, setLineProfile] = useState<LineProfile | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const pathname = usePathname();

  const updateUser = (data: Partial<User>) => {
    setUser((prev) => (prev ? { ...prev, ...data } : (data as User)));
  };

  // Execute liff.init() when the app is initialized
  useEffect(() => {
    const initLiff = async () => {
      try {
        if (!process.env.NEXT_PUBLIC_LIFF_ID)
          throw new Error(
            "NEXT_PUBLIC_LIFF_ID is not defined in the environment variables.",
          );

        await liff.init({ liffId: process.env.NEXT_PUBLIC_LIFF_ID });
        setLiffObject(liff);

        // Convert this promise chain to await
        await liff.ready;

        if (!liff.isLoggedIn()) {
          console.log("User not logged in, initiating login...");
          if (process.env.NEXT_PUBLIC_DISABLE_LIFF_LOGIN === "true") {
            console.log("LIFF login is disabled in this environment.");
            return;
          }
          liff.login();
        } else {
          console.log("User is already logged in");
          const accessToken = liff.getAccessToken();
          if (!accessToken) throw new Error("Access Token is null.");
          setAccessToken(accessToken);
          try {
            const lineProfile = await liff.getProfile();
            setLineProfile({
              displayName: lineProfile.displayName,
              pictureUrl: lineProfile.pictureUrl,
              userId: lineProfile.userId,
              statusMessage: lineProfile.statusMessage,
            });

            const user = await findOrCreateUser(lineProfile);
            setUser(user);
          } catch (err) {
            console.error("Error user authentication:", err);
          }
        }
      } catch (error) {
        // Fix the any type
        console.error("LIFF initialization failed.", error);
        // Properly handle error with type checking
        setLiffError(error instanceof Error ? error.message : String(error));
      }
    };

    if (pathname.includes("/truewallet")) return;
    void initLiff();
  }, [pathname]);

  return (
    <LiffContext.Provider
      value={{
        liff: liffObject,
        liffError,
        lineProfile,
        accessToken,
        user,
        updateUser,
      }}
    >
      {children}
    </LiffContext.Provider>
  );
}

export const useLiff = () => {
  const context = useContext(LiffContext);
  if (!context) {
    throw new Error("useLiff must be used within a LiffProvider");
  }
  return context;
};
