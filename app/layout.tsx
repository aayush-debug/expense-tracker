import type { Metadata } from "next";
import React from "react";
import { Inter, Roboto_Mono } from "next/font/google";
import "./globals.css";
import clsx from "clsx";
import { Providers } from "@/components/providers/Providers";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const robotoMono = Roboto_Mono({ subsets: ["latin"], variable: "--font-roboto-mono" });

export const metadata: Metadata = {
    title: "FINANCE_RADICAL",
    description: "Next-gen finance tracking for the bold.",
};

export const viewport = {
    width: "device-width",
    initialScale: 1,
    maximumScale: 1,
    userScalable: false,
};

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode;
}>) {
    return (
        <html lang="en">
            <body className={clsx(inter.variable, robotoMono.variable, "bg-background min-h-screen text-primary overflow-x-hidden selection:bg-white selection:text-black")}>
                <main className="max-w-[420px] mx-auto min-h-screen bg-background relative shadow-2xl shadow-black">
                    {/* Constrain to mobile width for authenticity */}
                    <Providers>
                        {children}
                    </Providers>
                </main>
            </body>
        </html>
    );
}
