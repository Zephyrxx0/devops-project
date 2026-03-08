"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function SessionGuard({ children }: { children: React.ReactNode }) {
    const router = useRouter();
    const [authorized, setAuthorized] = useState(false);

    useEffect(() => {
        if (!localStorage.getItem("session")) {
            router.push("/");
        } else {
            setAuthorized(true);
        }
    }, [router]);

    if (!authorized) {
        return (
            <div className="min-h-screen bg-bg-primary text-text-muted font-mono uppercase tracking-widest flex items-center justify-center text-sm">
                [ VERIFYING IDENTITY ]
            </div>
        );
    }

    return <>{children}</>;
}
