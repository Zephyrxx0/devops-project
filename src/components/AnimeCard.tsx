import { Anime } from "@/lib/jikan";

export default function AnimeCard({ anime }: { anime: Anime }) {
    const imageUrl = anime.images.webp?.large_image_url || anime.images.jpg?.large_image_url || "";

    return (
        <div className="w-64 flex-shrink-0 border-2 border-border bg-surface group relative flex flex-col hover:border-text-primary transition-colors cursor-pointer">
            {/* Score Badge */}
            <div className="absolute top-0 left-0 bg-text-primary text-bg-primary font-mono font-bold px-3 py-1 text-sm z-10 border-r-2 border-b-2 border-text-primary">
                {anime.score ? anime.score.toFixed(1) : "N/A"}
            </div>

            {/* Image */}
            <div className="h-80 w-full overflow-hidden border-b-2 border-border bg-bg-primary relative">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                    src={imageUrl}
                    alt={anime.title}
                    className="w-full h-full object-cover grayscale mix-blend-luminosity opacity-80 group-hover:grayscale-0 group-hover:mix-blend-normal group-hover:opacity-100 transition-all duration-300"
                    loading="lazy"
                />
            </div>

            {/* Content */}
            <div className="p-4 flex flex-col flex-1 justify-between font-mono gap-4">
                <h3 className="font-bold uppercase tracking-tight line-clamp-2 text-text-primary">
                    {anime.title}
                </h3>
                <div className="flex justify-between items-end text-xs text-text-muted uppercase tracking-widest mt-auto">
                    <span>{anime.type}</span>
                    <span>{anime.episodes ? `${anime.episodes} EPS` : "? EPS"}</span>
                </div>
            </div>
        </div>
    );
}
