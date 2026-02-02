"use client";

import { signIn } from "next-auth/react";
import { Sparkles, ArrowRight } from "lucide-react";
import React from "react";

export default function LoginPage() {
    return (
        <div className="min-h-screen flex items-center justify-center p-6 bg-[conic-gradient(at_top_right,_var(--tw-gradient-stops))] from-zinc-900 via-zinc-950 to-black">
            <div className="w-full max-w-sm space-y-8">
                <div className="text-center space-y-2">
                    <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-white mb-4 shadow-lg shadow-white/20">
                        <span className="text-black font-bold text-xl">F</span>
                    </div>
                    <h1 className="text-3xl font-bold tracking-tighter text-white">
                        FINANCE <span className="text-zinc-500">RADICAL</span>
                    </h1>
                    <p className="text-zinc-400 text-sm">
                        Next-gen tracking for your wealth.
                    </p>
                </div>

                <div className="space-y-4 pt-8">
                    <button
                        onClick={() => signIn("google", { callbackUrl: "/" })}
                        className="w-full group relative flex items-center justify-center gap-3 bg-white text-black h-12 rounded-xl font-medium transition-all hover:bg-zinc-200 hover:scale-[1.02] active:scale-[0.98]"
                    >
                        <svg className="w-5 h-5" viewBox="0 0 24 24">
                            <path
                                fill="currentColor"
                                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                            />
                            <path
                                fill="currentColor"
                                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                            />
                            <path
                                fill="currentColor"
                                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.26.81-.58z"
                            />
                            <path
                                fill="currentColor"
                                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                            />
                        </svg>
                        Sign in with Google
                    </button>

                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <span className="w-full border-t border-white/10" />
                        </div>
                        <div className="relative flex justify-center text-xs uppercase">
                            <span className="bg-black px-2 text-zinc-500">Or continue with</span>
                        </div>
                    </div>

                    <button
                        onClick={() => signIn("credentials", { callbackUrl: "/" })}
                        className="w-full h-12 rounded-xl bg-zinc-900 border border-white/10 text-white font-medium hover:bg-zinc-800 transition-all flex items-center justify-center gap-2 group"
                    >
                        <Sparkles size={16} className="text-zinc-500 group-hover:text-yellow-400 transition-colors" />
                        Demo Mode
                        <ArrowRight size={16} className="text-zinc-500 group-hover:translate-x-1 transition-transform" />
                    </button>
                </div>
            </div>
        </div>
    );
}
