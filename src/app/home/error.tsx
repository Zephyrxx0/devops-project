"use client";

import { useEffect } from "react";

export default function HomeError({
    error,
    reset,
}: {
    error: Error & { digest?: string };
    reset: () => void;
}) {
    useEffect(() => {
        console.error(error);
    }, [error]);

    return (
        <div className="min-h-screen bg-bg-primary flex items-center justify-center p-8">
            <div className="border-2 border-border p-8 md:p-12 bg-surface text-center max-w-lg font-mono shadow-2xl shadow-bg-primary w-full">
                <h2 className="text-2xl font-bold uppercase tracking-tighter mb-4 text-text-primary border-b-2 border-border pb-4">
                    [ SYSTEM_FAILURE ]
                </h2>
                <p className="text-text-muted mb-8 tracking-widest text-sm">
                    UNABLE TO CONNECT TO JIKAN API DATABANKS OR RENDER INTERFACE.
                </p>
                <button
                    onClick={() => reset()}
                    className="w-full bg-text-primary text-bg-primary font-bold uppercase tracking-widest py-4 hover:bg-transparent hover:text-text-primary border-2 border-text-primary transition-all"
                >
                    RETRY CONNECTION
                </button>
            </div>
        </div>
    );
}
