import Image from "next/image";
import type { PointerEvent } from "react";

// Cut-out photos of company people. The gold outline is part of each image.
// left = centre of the person, height = share of the stage height.
// depth = how far they move with the mouse; larger is nearer the viewer.
const PEOPLE = [
    { id: "advisor", w: 550, h: 517, left: "left-[13%]", height: "h-[68%]", depth: 6, z: "z-10", alt: "Universal Holdings team member on a call" },
    { id: "site", w: 426, h: 571, left: "left-[87%]", height: "h-[80%]", depth: 6, z: "z-10", alt: "Universal Holdings team member in Union Town" },
    { id: "presenter", w: 505, h: 557, left: "left-[26%] sm:left-[29%]", height: "h-[75%]", depth: 14, z: "z-20", alt: "Universal Holdings team member" },
    { id: "adil", w: 716, h: 760, left: "left-[73%] sm:left-[71%]", height: "h-[80%]", depth: 14, z: "z-20", alt: "Adil Siraj of Universal Holdings" },
    { id: "ceo", w: 699, h: 746, left: "left-1/2", height: "h-full", depth: 24, z: "z-30", alt: "Muhammad Azam Khan, CEO of Universal Holdings" },
];

// Stores the pointer position (-1 to 1) as CSS variables, so moving the mouse never re-renders React.
export function trackDepth(e: PointerEvent<HTMLElement>) {
    if (e.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--px", (((e.clientX - box.left) / box.width) * 2 - 1).toFixed(3));
    e.currentTarget.style.setProperty("--py", (((e.clientY - box.top) / box.height) * 2 - 1).toFixed(3));
}

export function resetDepth(e: PointerEvent<HTMLElement>) {
    e.currentTarget.style.removeProperty("--px");
    e.currentTarget.style.removeProperty("--py");
}

export default function HeroTeam() {
    return (
        <div className="relative w-full aspect-[1.9/1] sm:aspect-[3.1/1] [perspective:900px] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            <div className="absolute inset-0 [transform-style:preserve-3d] transition-transform duration-300 ease-out [transform:rotateY(calc(var(--px,0)*4deg))_rotateX(calc(var(--py,0)*-3deg))]">
                {PEOPLE.map((p) => (
                    <div
                        key={p.id}
                        className={`absolute bottom-0 -translate-x-1/2 ${p.left} ${p.height} ${p.z}`}
                        style={{ aspectRatio: `${p.w} / ${p.h}` }}
                    >
                        <div
                            className="relative h-full w-full transition-transform duration-300 ease-out drop-shadow-[0_18px_24px_rgba(0,0,0,0.6)] [mask-image:linear-gradient(to_bottom,black_76%,transparent)]"
                            style={{ transform: `translate3d(calc(var(--px, 0) * ${p.depth}px), 0, ${p.depth * 2}px)` }}
                        >
                            <Image src={`/hero/team/${p.id}.webp`} alt={p.alt} fill priority sizes="(min-width: 768px) 300px, 50vw" className="object-contain object-bottom" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
