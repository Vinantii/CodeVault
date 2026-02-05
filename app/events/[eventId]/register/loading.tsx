export default function Loading() {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen space-y-4">
            <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin" />
            <p className="text-muted-foreground animate-pulse font-medium">
                Getting registration form ready...
            </p>
        </div>
    );
}
