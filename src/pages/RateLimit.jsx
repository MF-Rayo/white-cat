export default function RateLimitPage() {

    return (
        <dev className="flex min-h-screen flex-col items-center justify-center text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-(--primary)">
                Error 429
            </p>

            <h1 className="text-5xl font-bold text-(--text) sm:text-7xl py-5">
                Many Requests 
            </h1>

            <p className="max-w-md text-(--text-secondary)">
                Please wait a few minutes to try again.
            </p>
        </dev>
    );
}