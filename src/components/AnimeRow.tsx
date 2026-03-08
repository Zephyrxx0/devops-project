import { Anime } from "@/lib/jikan";

export default function AnimeRow({ anime, index }: { anime: Anime; index: number }) {
    const rankNumber = (index + 1).toString().padStart(2, "0");

    const statusText = anime.status
        .replace("Currently Airing", "AIRING")
        .replace("Finished Airing", "FINISHED")
        .replace("Not yet aired", "UPCOMING");

    return (
        <div className="flex items-center justify-between border-b-2 border-border py-4 group hover:bg-surface transition-colors px-4 -mx-4 cursor-pointer">
            <div className="flex items-center gap-6">
                <span className="font-mono text-3xl font-bold text-text-muted group-hover:text-accent transition-colors">
                    {rankNumber}.
                </span>
                <div className="flex flex-col">
                    <h3 className="font-mono font-bold uppercase tracking-tight text-lg group-hover:text-accent transition-colors text-text-primary line-clamp-1">
                        {anime.title}
                    </h3>
                    <span className="font-mono text-xs text-text-muted uppercase tracking-widest mt-1">
                        {anime.genres.slice(0, 3).map((g) => g.name).join(" / ")}
                    </span>
                </div>
            </div>

            <div className="hidden sm:flex items-center gap-8 font-mono text-sm uppercase tracking-widest text-text-muted shrink-0">
                <span className="w-16 text-left">{anime.type}</span>
                <span className="w-24 text-right">{statusText}</span>
                <span className="w-16 text-right font-bold text-text-primary">
                    {anime.score ? anime.score.toFixed(1) : "N/A"}
                </span>
            </div>
        </div>
    );
}
