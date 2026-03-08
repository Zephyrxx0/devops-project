import { getTopAiringAnime, getSeasonalAnime, getTopRatedAnime } from "@/lib/jikan";
import Navbar from "@/components/Navbar";
import AnimeCard from "@/components/AnimeCard";
import AnimeRow from "@/components/AnimeRow";
import SessionGuard from "@/components/SessionGuard";
import { Play } from "lucide-react";

export default async function HomePage() {
    const [heroAnime, seasonalAnime, topRatedAnime] = await Promise.all([
        getTopAiringAnime(),
        getSeasonalAnime(),
        getTopRatedAnime()
    ]);

    return (
        <SessionGuard>
            <div className="min-h-screen bg-bg-primary flex flex-col">
                <Navbar />

                <main className="flex flex-col gap-16 md:gap-32 pb-32">

                    {/* SECTION 1: HERO / TOP AIRING */}
                    {heroAnime ? (
                        <section className="border-b-2 border-border flex flex-col md:flex-row relative">
                            <div className="flex-1 p-8 md:p-16 flex flex-col justify-center order-2 md:order-1 border-t-2 md:border-t-0 md:border-r-2 border-border bg-bg-primary relative z-10">
                                <div className="inline-flex font-mono text-xs uppercase tracking-widest text-bg-primary bg-accent px-3 py-1 font-bold w-max mb-6">
                                    {heroAnime.status} // TOP RATED
                                </div>

                                <h1 className="text-4xl md:text-6xl font-bold uppercase tracking-tighter mb-6 line-clamp-3">
                                    {heroAnime.title}
                                </h1>

                                <div className="flex gap-4 font-mono text-sm uppercase tracking-widest text-text-muted mb-8 border-l-2 border-text-muted pl-4">
                                    <span>SCORE: {heroAnime.score}</span>
                                    <span>/</span>
                                    <span>{heroAnime.episodes || "?"} EPS</span>
                                    <span>/</span>
                                    <span>{heroAnime.year || "TBA"}</span>
                                </div>

                                <p className="text-text-muted max-w-xl leading-relaxed mb-10 line-clamp-4">
                                    {heroAnime.synopsis}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-10 font-mono text-xs uppercase">
                                    {heroAnime.genres.map(g => (
                                        <span key={g.mal_id} className="border-2 border-border px-3 py-1 text-text-muted">
                                            {g.name}
                                        </span>
                                    ))}
                                </div>

                                <button className="flex items-center justify-center gap-3 bg-text-primary text-bg-primary font-mono font-bold px-8 py-4 uppercase tracking-widest hover:bg-transparent hover:text-text-primary border-2 border-text-primary transition-all w-full sm:w-max group">
                                    <Play size={18} className="fill-bg-primary group-hover:fill-text-primary transition-colors" />
                                    <span>WATCH NOW</span>
                                </button>
                            </div>

                            <div className="flex-1 h-[400px] md:h-auto relative overflow-hidden order-1 md:order-2 bg-surface">
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                    src={heroAnime.images.webp?.large_image_url}
                                    alt={heroAnime.title}
                                    className="w-full h-full object-cover grayscale mix-blend-luminosity opacity-70 hover:grayscale-0 hover:mix-blend-normal hover:opacity-100 transition-all duration-700"
                                />
                            </div>
                        </section>
                    ) : (
                        <section className="p-8 md:p-16 border-b-2 border-border">
                            <div className="text-accent font-mono uppercase tracking-widest">[ERR: UNABLE TO FETCH HERO DATA]</div>
                        </section>
                    )}

                    {/* SECTION 2: TRENDING REGION */}
                    <section className="px-8 md:px-16 flex flex-col gap-8">
                        <h2 className="text-2xl md:text-4xl font-bold uppercase tracking-tighter border-b-2 border-text-primary pb-4 inline-block w-max pr-8">
                            Trending This Season.
                        </h2>

                        {seasonalAnime.length > 0 ? (
                            <div className="scroll-row">
                                {seasonalAnime.map((anime) => (
                                    <AnimeCard key={anime.mal_id} anime={anime} />
                                ))}
                            </div>
                        ) : (
                            <div className="skeleton h-80 w-full"></div>
                        )}
                    </section>

                    {/* SECTION 3: TOP RATED */}
                    <section className="px-8 md:px-16 flex flex-col gap-8">
                        <h2 className="text-2xl md:text-4xl font-bold uppercase tracking-tighter border-b-2 border-text-primary pb-4 inline-block w-max pr-8">
                            Top Rated.
                        </h2>

                        {topRatedAnime.length > 0 ? (
                            <div className="flex flex-col">
                                {topRatedAnime.map((anime, idx) => (
                                    <AnimeRow key={anime.mal_id} anime={anime} index={idx} />
                                ))}
                            </div>
                        ) : (
                            <div className="skeleton h-64 w-full"></div>
                        )}
                    </section>

                </main>

                {/* FOOTER */}
                <footer className="mt-auto border-t-2 border-border p-8 md:px-16 flex flex-col md:flex-row justify-between items-start md:items-center gap-8 font-mono text-sm uppercase text-text-muted tracking-widest bg-surface">
                    <div>
                        <span className="text-text-primary font-bold">VOIDFRAME</span> // NOT A REAL SERVICE. MOCKUP ONLY.
                    </div>
                    <div>
                        DATA POWERED BY <a href="https://jikan.moe" target="_blank" rel="noreferrer" className="text-accent hover:underline underline-offset-4">JIKAN API</a>
                    </div>
                </footer>
            </div>
        </SessionGuard>
    );
}
