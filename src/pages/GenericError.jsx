export default function GenericErrorPage() {

    return (
        <dev className="flex min-h-screen flex-col items-center justify-center text-center">
            <p className="text-sm font-semibold uppercase tracking-widest text-(--primary)">
                Error
            </p>

            <h1 className="text-5xl font-bold text-(--text) sm:text-7xl py-5">
                ¡Ups!
            </h1>

            <p className="max-w-md text-(--text-secondary)">
                An unexpected error occurred.
            </p>
        </dev>
    );
}