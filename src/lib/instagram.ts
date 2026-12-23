import { LOCAL_POSTS } from "@/config/posts";
import { SOCIAL } from "@/config/social";

// The only file that knows where posts come from. To move to Meta's official API, rewrite
// getInstagramPosts() to return the same shape; the UI does not need to change.
export type SocialPost = {
    id: string;
    permalink: string;
    imageUrl: string;
    videoUrl?: string;
    caption: string;
    timestamp: string;
    isVideo: boolean;
    isReel: boolean;
    popupUntil?: string;
    popupOrder?: number;
};

type BeholdPost = {
    id: string;
    permalink: string;
    timestamp: string;
    mediaType: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
    isReel?: boolean;
    mediaUrl?: string | null;
    thumbnailUrl?: string;
    sizes?: { medium?: { mediaUrl?: string } };
    caption?: string;
    prunedCaption?: string;
};

export async function getInstagramPosts(limit = 6): Promise<SocialPost[]> {
    if (!SOCIAL.beholdFeedId) return LOCAL_POSTS.slice(0, limit);

    try {
        // Cached for 6 hours: each uncached request counts against Behold's monthly view limit.
        const res = await fetch(`https://feeds.behold.so/${SOCIAL.beholdFeedId}`, {
            next: { revalidate: 21600 },
            signal: AbortSignal.timeout(8000),
        });
        if (!res.ok) throw new Error(`Behold responded ${res.status}`);
        const data: { posts?: BeholdPost[] } = await res.json();

        return (data.posts ?? [])
            .map((post) => ({
                id: post.id,
                permalink: post.permalink,
                imageUrl:
                    post.sizes?.medium?.mediaUrl ??
                    (post.mediaType === "VIDEO" ? post.thumbnailUrl : post.mediaUrl) ??
                    "",
                caption: post.prunedCaption ?? post.caption ?? "",
                timestamp: post.timestamp,
                isVideo: post.mediaType === "VIDEO",
                isReel: post.isReel === true,
            }))
            .filter((post) => post.imageUrl)
            .slice(0, limit);
    } catch (error) {
        // A feed outage must never break the page; the section is simply left out.
        console.error("Instagram feed unavailable:", error);
        return [];
    }
}
