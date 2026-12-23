import Image from "next/image";
import Link from "next/link";
import { Eyebrow } from "@/components/ui/Eyebrow";

export default function CeoSpotlight() {
    return (
        <section className="container mx-auto px-4 md:px-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 items-center overflow-hidden rounded-3xl border border-primary/30 bg-secondary/20">
                <Image
                    src="/team/azam-khan.jpg"
                    alt="Muhammad Azam Khan, CEO of Universal Holdings"
                    width={1084}
                    height={1012}
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    loading="eager"
                    className="h-auto w-full"
                />
                <div className="space-y-5 p-6 md:p-10 lg:p-14">
                    <Eyebrow>Meet Our CEO</Eyebrow>
                    <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight leading-tight">
                        Muhammad <span className="text-primary">Azam Khan</span>
                    </h2>
                    <p className="text-sm font-bold uppercase tracking-widest text-muted-foreground">
                        Founder &amp; CEO, Universal Holdings
                    </p>
                    <p className="text-lg leading-relaxed text-muted-foreground">
                        With over 15 years in Lahore&apos;s real estate market, Azam built Universal Holdings on a simple
                        principle: never recommend a plot he wouldn&apos;t buy for his own family.
                    </p>
                    <Link href="/about" className="inline-block rounded-full bg-primary px-8 py-3 font-bold text-black hover:opacity-90">
                        Read Our Story
                    </Link>
                </div>
            </div>
        </section>
    );
}
