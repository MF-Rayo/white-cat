import { useLocation } from "react-router-dom";

export function NotFoundPage() {
    const { pathname } = useLocation();

    return (
        <dev className="flex min-h-screen flex-col items-center justify-center text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-(--primary)">
                Error 404
            </p>

            <h1 className="text-5xl font-bold text-(--text) sm:text-7xl py-5">
                Page not found
            </h1>

            <p className="max-w-md text-(--text-secondary)">
                We couldn't find{" "}
                <code className="rounded bg-(--border) px-1.5 py-0.5 text-sm text-(--text) break-all">
                    {pathname}
                </code>
                . It may have been moved or the address is wrong.
            </p>
        </dev>
    );
}