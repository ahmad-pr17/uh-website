"use client";

import { useEffect, useRef } from "react";
import { X } from "lucide-react";
import type { SocialPost } from "@/lib/instagram";

const MAX_AGE_DAYS = 30;

// Shows the newest post once per browser session. Posts older than MAX_AGE_DAYS never pop up.
export default function LatestPostPopup({ post }: { post: SocialPost }) {
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const age = Date.now() - new Date(post.timestamp).getTime();
        const expired = post.popupUntil && Date.now() > new Date(post.popupUntil).getTime();
        if (expired || age > MAX_AGE_DAYS * 86_400_000) return;

        const key = `seen-post-${post.id}`;
        const timer = setTimeout(() => {
            if (sessionStorage.getItem(key)) return;
            sessionStorage.setItem(key, "1");
            ref.current?.showModal();
        }, 1500);
        return () => clearTimeout(timer);
    }, [post.id, post.timestamp, post.popupUntil]);

    const close = () => ref.current?.close();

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
                {post.videoUrl ? (
                    <video src={post.videoUrl} autoPlay muted loop controls playsInline className="w-full max-h-[60dvh] bg-black" />
                ) : (
                    // eslint-disable-next-line @next/next/no-img-element -- remote feed images
                    <img src={post.imageUrl} alt="" className="w-full max-h-[60dvh] object-contain bg-black" />
                )}
                <div className="p-4 space-y-3">
                    <p className="text-sm text-muted-foreground">{post.caption}</p>
                    <a
                        href={post.permalink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-block text-primary font-medium underline underline-offset-4"
                    >
                        View on Instagram
                    </a>
                </div>
            </div>
        </dialog>
    );
}
