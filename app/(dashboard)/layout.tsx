"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { BottomNav } from "@/components/layout/BottomNav";
import { Header } from "@/components/layout/Header";
import { SMSProvider } from "@/components/features/SMSProvider";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
    const { data: session, status } = useSession();
    const router = useRouter();

    useEffect(() => {
        if (status === "unauthenticated") {
            router.push("/login");
        }
    }, [status, router]);

    if (status === "loading") {
        return <div className="min-h-screen flex items-center justify-center bg-black text-white text-xs font-mono uppercase tracking-widest">Loading...</div>;
    }

    if (!session) {
        return null;
    }

    return (
        <SMSProvider>
            <div className="bg-background min-h-screen pb-32">
                <Header smsActive={true} />
                <main className="pt-24">
                    {children}
                </main>
                <BottomNav />
            </div>
        </SMSProvider>
    );
}
