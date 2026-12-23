"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { SocialPost } from "@/lib/instagram";

const MAX_AGE_DAYS = 30;

const isCurrent = (post: SocialPost) =>
    Date.now() - new Date(post.timestamp).getTime() <= MAX_AGE_DAYS * 86_400_000 &&
    !(post.popupUntil && Date.now() > new Date(post.popupUntil).getTime());

// Shown once per browser session. Event posts (those with popupUntil) are shown together;
// otherwise only the newest post. Posts older than MAX_AGE_DAYS never pop up.
export default function LatestPostPopup({ posts }: { posts: SocialPost[] }) {
    const ref = useRef<HTMLDialogElement>(null);
    const [index, setIndex] = useState(0);

    const newest = posts[0];
    const featured = newest?.popupUntil ? posts.filter((post) => post.popupUntil) : posts.slice(0, 1);
    const post = featured[index] ?? newest;

    useEffect(() => {
        const current = featured.filter(isCurrent);
        if (current.length === 0) return;

        const key = `seen-post-${current.map((item) => item.id).join("-")}`;
        const timer = setTimeout(() => {
            if (sessionStorage.getItem(key)) return;
            sessionStorage.setItem(key, "1");
            ref.current?.showModal();
        }, 1500);
        return () => clearTimeout(timer);
        // The posts come from the server and do not change while the page is open.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const close = () => ref.current?.close();
    const step = (by: number) => setIndex((i) => (i + by + featured.length) % featured.length);
    const arrowClass =
        "absolute top-1/2 -translate-y-1/2 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-primary hover:text-black";

    if (!post) return null;

    return (
        <dialog
            ref={ref}
            aria-label="Latest update"
            // A click on the dialog element itself is a click on the backdrop.
            onClick={(event) => event.target === ref.current && close()}
            className="m-auto w-[min(92vw,26rem)] max-h-[90dvh] overflow-y-auto rounded-2xl border border-border bg-background p-0 text-white backdrop:bg-black/70"
        >
            <div className="relative">
                <button
                    type="button"
                    onClick={close}
                    aria-label="Close"
                    className="absolute top-3 right-3 z-10 rounded-full bg-black/70 p-2 text-white hover:bg-primary hover:text-black"
                >
                    <X className="w-5 h-5" />
                </button>
                <div className="relative">
                    {post.videoUrl ? (
                        <video src={post.videoUrl} autoPlay muted loop controls playsInline className="w-full max-h-[60dvh] bg-black" />
                    ) : (
                        // eslint-disable-next-line @next/next/no-img-element -- remote feed images
                        <img src={post.imageUrl} alt="" className="w-full max-h-[60dvh] object-contain bg-black" />
                    )}
                    {featured.length > 1 && (
                        <>
                            <button type="button" onClick={() => step(-1)} aria-label="Previous post" className={`${arrowClass} left-3`}>
                                <ChevronLeft className="w-5 h-5" />
                            </button>
                            <button type="button" onClick={() => step(1)} aria-label="Next post" className={`${arrowClass} right-3`}>
                                <ChevronRight className="w-5 h-5" />
                            </button>
                        </>
                    )}
                </div>
                <div className="p-4 space-y-3">
                    <p className="text-sm text-muted-foreground">{post.caption}</p>
                    <div className="flex items-center justify-between gap-4">
                        <a
                            href={post.permalink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-primary font-medium underline underline-offset-4"
                        >
                            View on Instagram
                        </a>
                        {featured.length > 1 && (
                            <span className="text-xs text-muted-foreground">
                                {index + 1} of {featured.length}
                            </span>
                        )}
                    </div>
                </div>
            </div>
        </dialog>
    );
}
