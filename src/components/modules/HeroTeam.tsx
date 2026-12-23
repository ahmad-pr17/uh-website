import Image from "next/image";
import type { CSSProperties, PointerEvent } from "react";

// Cut-out photos of company people. The gold outline is part of each image.
// place = position in the stage (left = centre of the person, h = share of its height).
// Phones: CEO on top, the other four in a row below his chin so no face is covered.
// Wider screens: everyone overlaps in one line.
// depth = how far they move with the mouse; larger is nearer the viewer.
const PEOPLE = [
    { id: "advisor", w: 550, h: 517, place: "left-[15%] bottom-0 h-[30%] z-30 sm:left-[13%] sm:h-[68%] sm:z-10", depth: 6, alt: "Universal Holdings team member on a call" },
    { id: "site", w: 426, h: 571, place: "left-[87%] bottom-0 h-[36%] z-30 sm:h-[80%] sm:z-10", depth: 6, alt: "Universal Holdings team member in Union Town" },
    { id: "presenter", w: 505, h: 557, place: "left-[39%] bottom-0 h-[33%] z-30 sm:left-[29%] sm:h-[75%] sm:z-20", depth: 14, alt: "Universal Holdings team member" },
    { id: "adil", w: 716, h: 760, place: "left-[63%] bottom-0 h-[34%] z-30 sm:left-[71%] sm:h-[80%] sm:z-20", depth: 14, alt: "Adil Siraj of Universal Holdings" },
    { id: "ceo", w: 699, h: 746, place: "left-1/2 bottom-[23%] h-[77%] z-20 sm:bottom-0 sm:h-full sm:z-30", depth: 24, alt: "Muhammad Azam Khan, CEO of Universal Holdings" },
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
        <div className="relative w-full aspect-square sm:aspect-[3.1/1] sm:[perspective:900px] animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200">
            <div className="absolute inset-0 transition-transform duration-300 ease-out sm:[transform-style:preserve-3d] sm:[transform:rotateY(calc(var(--px,0)*4deg))_rotateX(calc(var(--py,0)*-3deg))]">
                {PEOPLE.map((p) => (
                    <div
                        key={p.id}
                        className={`absolute -translate-x-1/2 ${p.place}`}
                        style={{ aspectRatio: `${p.w} / ${p.h}` }}
                    >
                        <div
                            className="relative h-full w-full transition-transform duration-300 ease-out drop-shadow-[0_18px_24px_rgba(0,0,0,0.6)] [mask-image:linear-gradient(to_bottom,black_76%,transparent)] sm:[transform:translate3d(calc(var(--px,0)*var(--d)),0,calc(var(--d)*2))]"
                            style={{ "--d": `${p.depth}px` } as CSSProperties}
                        >
                            <Image src={`/hero/team/${p.id}.webp`} alt={p.alt} fill priority sizes="(min-width: 768px) 300px, 50vw" className="object-contain object-bottom" />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
