export default function HomeLoading() {
    return (
        <div className="min-h-screen bg-bg-primary p-8 md:p-16 flex flex-col gap-16 md:gap-32">
            {/* Navbar Skeleton */}
            <div className="flex justify-between items-center border-b-2 border-border pb-4">
                <div className="skeleton h-8 w-1/4" />
                <div className="skeleton h-8 w-1/4" />
            </div>

            {/* Hero Skeleton */}
            <div className="skeleton h-[500px] w-full" />

            {/* Trending Skeleton */}
            <div className="flex flex-col gap-4">
                <div className="skeleton h-10 w-1/3" />
                <div className="skeleton h-80 w-full" />
            </div>

            {/* Top Rated Skeleton */}
            <div className="flex flex-col gap-4">
                <div className="skeleton h-10 w-1/4" />
                <div className="skeleton h-24 w-full" />
                <div className="skeleton h-24 w-full" />
                <div className="skeleton h-24 w-full" />
            </div>
        </div>
    );
}
