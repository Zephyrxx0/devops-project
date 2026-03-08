"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Logo from "./Logo";

export default function Navbar() {
    const router = useRouter();
    const [username, setUsername] = useState<string | null>(null);

    useEffect(() => {
        const session = localStorage.getItem("session");
        if (session) {
            setUsername(session);
        }
    }, []);

    const handleLogout = () => {
        localStorage.removeItem("session");
        router.push("/");
    };

    if (!username) return null;

    return (
        <nav className="border-b-2 border-border p-4 md:px-8 flex justify-between items-center bg-bg-primary sticky top-0 z-50">
            <div className="flex items-center gap-4">
                <Logo size="small" />
                <span className="hidden md:inline font-mono font-bold tracking-widest uppercase text-text-primary">
                    VOIDFRAME
                </span>
            </div>
            <div className="flex items-center gap-6 font-mono text-sm uppercase">
                <span className="text-text-muted hidden sm:inline tracking-widest">
                    ID: {username}
                </span>
                <button
                    onClick={handleLogout}
                    className="text-text-primary hover:text-accent hover:bg-surface border-2 border-transparent hover:border-accent transition-all tracking-widest font-bold px-3 py-1"
                >
                    [LOGOUT]
                </button>
            </div>
        </nav>
    );
}
