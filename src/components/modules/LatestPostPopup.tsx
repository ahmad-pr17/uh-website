"use client";

import { useEffect, useRef, useState } from "react";
import { X } from "lucide-react";
import type { SocialPost } from "@/lib/instagram";

const MAX_AGE_DAYS = 30;

const isCurrent = (post: SocialPost) =>
    Date.now() - new Date(post.timestamp).getTime() <= MAX_AGE_DAYS * 86_400_000 &&
    !(post.popupUntil && Date.now() > new Date(post.popupUntil).getTime());

// Shown once per browser session. Event posts (those with popupUntil) appear together in one
// pop-up, ordered by popupOrder; otherwise only the newest post. Posts older than MAX_AGE_DAYS
// never pop up.
export default function LatestPostPopup({ posts }: { posts: SocialPost[] }) {
    const ref = useRef<HTMLDialogElement>(null);
    // Filled in the browser, so expired posts are judged by the visitor's clock, not build time.
    const [shown, setShown] = useState<SocialPost[]>([]);

    useEffect(() => {
        const events = posts.filter((post) => post.popupUntil).sort((a, b) => (a.popupOrder ?? 0) - (b.popupOrder ?? 0));
        const featured = events.length > 0 ? events : posts.slice(0, 1);
        const current = featured.filter(isCurrent);
        if (current.length === 0) return;

        const key = `seen-post-${current.map((post) => post.id).join("-")}`;
        const timer = setTimeout(() => {
            if (sessionStorage.getItem(key)) return;
            setShown(current);
        }, 1500);
        return () => clearTimeout(timer);
    }, [posts]);

    // Open only once the posters are in the page, so the dialog is sized and centred correctly.
    useEffect(() => {
        if (shown.length === 0 || ref.current?.open) return;
        sessionStorage.setItem(`seen-post-${shown.map((post) => post.id).join("-")}`, "1");
        ref.current?.showModal();
    }, [shown]);

    const close = () => ref.current?.close();
    const several = shown.length > 1;

    return (
        <dialog
            ref={ref}
            aria-label="Latest updates"
            // A click on the dialog element itself is a click on the backdrop.
            onClick={(event) => event.target === ref.current && close()}
            className={`m-auto max-h-[90dvh] overflow-y-auto rounded-2xl border border-border bg-background p-0 text-white backdrop:bg-black/70 ${
                several ? "w-[min(92vw,48rem)]" : "w-[min(92vw,26rem)]"
            }`}
        >
            {/* Stays in reach while the stacked posters are scrolled on a phone. */}
            <div className="sticky top-0 z-10 h-0">
                <button
                    type="button"
                    onClick={close}
                    aria-label="Close"
                    className="absolute top-3 right-3 rounded-full bg-black/70 p-2 text-white hover:bg-primary hover:text-black"
                >
                    <X className="w-5 h-5" />
                </button>
            </div>
            {/* Side by side on wide screens, stacked on phones. */}
            <div className={`grid gap-px bg-border ${several ? "sm:grid-cols-2" : ""}`}>
                {shown.map((post) => (
                    <figure key={post.id} className="flex flex-col bg-background">
                        {post.videoUrl ? (
                            <video src={post.videoUrl} autoPlay muted loop controls playsInline className="w-full max-h-[60dvh] bg-black" />
                        ) : (
                            // eslint-disable-next-line @next/next/no-img-element -- remote feed images
                            <img src={post.imageUrl} alt="" className="w-full max-h-[60dvh] object-contain bg-black" />
                        )}
                        <figcaption className="p-4 space-y-3">
                            <p className="text-sm text-muted-foreground">{post.caption}</p>
                            <a
                                href={post.permalink}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-block text-primary font-medium underline underline-offset-4"
                            >
                                View on Instagram
                            </a>
                        </figcaption>
                    </figure>
                ))}
            </div>
        </dialog>
    );
}
