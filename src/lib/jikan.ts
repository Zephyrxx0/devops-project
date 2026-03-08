// Types for Jikan API v4 responses

export interface AnimeImage {
    image_url: string;
    small_image_url: string;
    large_image_url: string;
}

export interface AnimeImages {
    jpg: AnimeImage;
    webp: AnimeImage;
}

export interface AnimeGenre {
    mal_id: number;
    type: string;
    name: string;
    url: string;
}

export interface Anime {
    mal_id: number;
    url: string;
    images: AnimeImages;
    title: string;
    title_english: string | null;
    title_japanese: string | null;
    type: string;
    episodes: number | null;
    status: string;
    score: number | null;
    synopsis: string | null;
    year: number | null;
    genres: AnimeGenre[];
}

export interface JikanResponse<T> {
    data: T;
    pagination?: {
        last_visible_page: number;
        has_next_page: boolean;
        current_page: number;
        items: {
            count: number;
            total: number;
            per_page: number;
        };
    };
}

const API_BASE = "https://api.jikan.moe/v4";

// Helper for delay to handle rate limits if needed (Jikan allows 3 req/sec)
const delay = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

async function fetchJikan<T>(endpoint: string): Promise<T | null> {
    try {
        const res = await fetch(`${API_BASE}${endpoint}`, {
            next: { revalidate: 3600 }, // Cache for 1 hour to avoid rate limits
        });

        if (!res.ok) {
            if (res.status === 429) {
                console.warn("Jikan API rate limit exceeded");
            }
            return null;
        }

        const data = await res.json();
        return data as T;
    } catch (error) {
        console.error(`Failed to fetch ${endpoint}:`, error);
        return null;
    }
}

export async function getTopAiringAnime() {
    const res = await fetchJikan<JikanResponse<Anime[]>>("/top/anime?filter=airing&limit=1");
    return res?.data?.[0] || null;
}

export async function getSeasonalAnime() {
    const res = await fetchJikan<JikanResponse<Anime[]>>("/seasons/now?limit=12");
    return res?.data || [];
}

export async function getTopRatedAnime() {
    const res = await fetchJikan<JikanResponse<Anime[]>>("/top/anime?limit=10");
    return res?.data || [];
}
