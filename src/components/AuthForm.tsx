"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { loginUser, signupUser } from "@/lib/auth";

export default function AuthForm() {
    const router = useRouter();
    const [mode, setMode] = useState<"login" | "signup">("login");
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(e: React.FormEvent) {
        e.preventDefault();
        setError("");

        if (!username.trim() || !password.trim()) {
            setError("ALL FIELDS REQUIRED");
            return;
        }

        setLoading(true);

        const action = mode === "login" ? loginUser : signupUser;
        const res = await action(username, password);

        setLoading(false);

        if (!res.success) {
            setError(res.error?.toUpperCase() || "UNKNOWN ERROR");
        } else {
            // Store session and redirect
            localStorage.setItem("session", res.username!);
            router.push("/home");
        }
    }

    return (
        <div className="w-full max-w-sm">
            {/* Tabs */}
            <div className="flex gap-6 mb-8 border-b-2 border-border pb-2 font-mono uppercase text-sm tracking-widest">
                <button
                    className={`${mode === "login" ? "text-text-primary" : "text-text-muted hover:text-text-primary"
                        } transition-colors relative`}
                    onClick={() => {
                        setMode("login");
                        setError("");
                    }}
                >
                    Login
                    {mode === "login" && (
                        <div className="absolute -bottom-[10px] left-0 w-full h-[2px] bg-accent" />
                    )}
                </button>
                <button
                    className={`${mode === "signup" ? "text-text-primary" : "text-text-muted hover:text-text-primary"
                        } transition-colors relative`}
                    onClick={() => {
                        setMode("signup");
                        setError("");
                    }}
                >
                    Sign Up
                    {mode === "signup" && (
                        <div className="absolute -bottom-[10px] left-0 w-full h-[2px] bg-accent" />
                    )}
                </button>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="flex flex-col gap-2">
                    <label className="uppercase font-mono text-xs tracking-widest text-text-muted">
                        Username
                    </label>
                    <input
                        type="text"
                        placeholder="ENTER USERNAME"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        disabled={loading}
                    />
                </div>

                <div className="flex flex-col gap-2">
                    <label className="uppercase font-mono text-xs tracking-widest text-text-muted">
                        Password
                    </label>
                    <input
                        type="password"
                        placeholder="ENTER PASSWORD"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        disabled={loading}
                    />
                </div>

                {error && (
                    <div className="p-3 border-2 border-accent text-accent font-mono text-xs tracking-wider uppercase">
                        [ERR] {error}
                    </div>
                )}

                <button
                    type="submit"
                    disabled={loading}
                    className="mt-4 w-full bg-text-primary text-bg-primary font-mono font-bold uppercase tracking-widest py-3 border-2 border-text-primary hover:bg-transparent hover:text-text-primary transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {loading ? "PROCESSING..." : mode === "login" ? "INITIALIZE LOGIN" : "REGISTER IDENTITY"}
                </button>
            </form>
        </div>
    );
}
