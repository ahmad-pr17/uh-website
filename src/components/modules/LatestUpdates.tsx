import { Play } from "lucide-react";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { SOCIAL } from "@/config/social";
import { getInstagramPosts } from "@/lib/instagram";

const dateFormat = new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "Asia/Karachi",
});

// Facebook's Page Plugin. It does not resize after loading, so 340px is used to fit small phones.
const facebookPluginSrc = (pageUrl: string) =>
    `https://www.facebook.com/plugins/page.php?${new URLSearchParams({
        href: pageUrl,
        tabs: "timeline",
        width: "340",
        height: "600",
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

            <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-6">
                {posts.length > 0 && (
                    <div className="w-full flex-1 space-y-4">
                        <ul className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {posts.map((post) => (
                                <li key={post.id}>
                                    <a
                                        href={post.permalink}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="group block h-full overflow-hidden rounded-2xl border border-border bg-secondary/20 hover:border-primary transition-colors"
                                    >
                                        <div className="relative aspect-square">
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
                                        </div>
                                        <div className="p-3 space-y-1">
                                            <p className="text-sm text-muted-foreground line-clamp-2">{post.caption}</p>
                                            <p className="text-xs text-muted-foreground/60">
                                                {dateFormat.format(new Date(post.timestamp))}
                                            </p>
                                        </div>
                                    </a>
                                </li>
                            ))}
                        </ul>
                        {instagramUrl && (
                            <a
                                href={instagramUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block text-primary font-medium underline underline-offset-4"
                            >
                                See more on Instagram
                            </a>
                        )}
                    </div>
                )}

                {facebookPageUrl && (
                    <iframe
                        src={facebookPluginSrc(facebookPageUrl)}
                        title="Universal Holdings on Facebook"
                        width={340}
                        height={600}
                        loading="lazy"
                        allow="encrypted-media; web-share"
                        className="shrink-0 max-w-full rounded-2xl border border-border bg-white"
                    />
                )}
            </div>
        </section>
    );
}
