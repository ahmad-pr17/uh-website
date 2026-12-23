import { Play } from "lucide-react";
import LatestPostPopup from "@/components/modules/LatestPostPopup";
import { Carousel } from "@/components/ui/Carousel";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SOCIAL } from "@/config/social";
import { getInstagramPosts } from "@/lib/instagram";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Karachi",
});

// Matches the post cards (384px image + caption).
const CARD_HEIGHT = 468;

// Facebook's Page Plugin. It does not resize after loading, so 340px is used to fit small phones.
const facebookPluginSrc = (pageUrl: string) =>
    `https://www.facebook.com/plugins/page.php?${new URLSearchParams({
        href: pageUrl,
        tabs: "timeline",
        width: "340",
        height: String(CARD_HEIGHT),
        adapt_container_width: "true",
    })}`;

export default async function LatestUpdates() {
    const posts = await getInstagramPosts();
    const { facebookPageUrl, instagramUrl } = SOCIAL;

    if (posts.length === 0 && !facebookPageUrl) return null;

    return (
        <section className="container mx-auto px-4 md:px-6 space-y-8">
            <div className="text-center space-y-3">
                <Eyebrow>Follow Us</Eyebrow>
                <h2 className="text-3xl md:text-5xl font-bold text-white tracking-tight">Latest Updates</h2>
            </div>

            {posts.length > 0 && <LatestPostPopup post={posts[0]} />}

            {/* One sideways-scrolling row: reels are tall (9:16), other posts 4:5, then Facebook. */}
            <Carousel autoPlay={false}>
                {posts.map((post) => (
                    <article
                        key={post.id}
                        data-carousel-item
                        className={`shrink-0 snap-start overflow-hidden rounded-2xl border border-border bg-secondary/20 hover:border-primary transition-colors first:ml-auto last:mr-auto ${
                            post.isReel ? "w-[216px]" : "w-[307px]"
                        }`}
                    >
                        <div className="relative h-96 bg-black">
                            {post.videoUrl ? (
                                // Browsers only allow autoplay when muted; the controls let visitors turn sound on.
                                <video
                                    src={post.videoUrl}
                                    autoPlay
                                    muted
                                    loop
                                    controls
                                    playsInline
                                    aria-label={post.caption.slice(0, 120)}
                                    className="h-full w-full object-cover"
                                />
                            ) : (
                                <a href={post.permalink} target="_blank" rel="noopener noreferrer">
                                    {/* eslint-disable-next-line @next/next/no-img-element -- remote feed images */}
                                    <img
                                        src={post.imageUrl}
                                        alt={post.caption.slice(0, 120) || "Instagram post"}
                                        loading="lazy"
                                        className="h-full w-full object-cover"
                                    />
                                    {post.isVideo && (
                                        <Play aria-label="Video" className="absolute top-3 right-3 w-5 h-5 text-white drop-shadow" />
                                    )}
                                </a>
                            )}
                        </div>
                        <a href={post.permalink} target="_blank" rel="noopener noreferrer" className="block p-3 space-y-1">
                            <p className="text-sm text-muted-foreground line-clamp-2 min-h-10">{post.caption}</p>
                            <p className="text-xs text-muted-foreground/60">{dateFormat.format(new Date(post.timestamp))}</p>
                        </a>
                    </article>
                ))}

                {facebookPageUrl && (
                    <iframe
                        data-carousel-item
                        src={facebookPluginSrc(facebookPageUrl)}
                        title="Universal Holdings on Facebook"
                        width={340}
                        height={CARD_HEIGHT}
                        loading="lazy"
                        allow="encrypted-media; web-share"
                        className="shrink-0 snap-start max-w-full rounded-2xl border border-border bg-white first:ml-auto last:mr-auto"
                    />
                )}
            </Carousel>

            {posts.length > 0 && instagramUrl && (
                <div className="text-center">
                    <a
                        href={instagramUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary font-medium underline underline-offset-4"
                    >
                        See more on Instagram
                    </a>
                </div>
            )}
        </section>
    );
}
