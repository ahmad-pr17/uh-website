"use client";

import { useEffect, useRef } from "react";

// Plays muted while on screen and pauses when scrolled away, so visitors only download the
// reels they actually see.
export function AutoPlayVideo({ src, poster, label, className }: { src: string; poster?: string; label: string; className?: string }) {
    const ref = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = ref.current;
        if (!video) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) video.play().catch(() => {}); // blocked: controls remain
                else video.pause();
            },
            { threshold: 0.5 }
        );
        observer.observe(video);
        return () => observer.disconnect();
    }, []);

    return (
        <video
            ref={ref}
            src={src}
            poster={poster}
            muted
            loop
            controls
            playsInline
            preload={poster ? "none" : "metadata"}
            aria-label={label}
            className={className}
        />
    );
}
