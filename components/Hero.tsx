'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, FileDown } from 'lucide-react';
import { sound } from '@/lib/audio';

export default function Hero() {
  return (
    <section id="home" className="border-b border-border bg-background">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Column: Clear Headline & Primary Actions */}
          <div className="flex flex-col items-start gap-6 lg:col-span-7">
            <p className="inline-flex items-center gap-2 rounded-full border border-border bg-card px-3.5 py-1 text-xs font-medium text-muted-foreground">
              <span className="size-2 rounded-full bg-emerald-500" aria-hidden="true" />
              Founder @ Ornitech · SCET Surat
            </p>

            <div className="space-y-3">
              <h1 className="font-heading text-4xl font-extrabold tracking-tight text-foreground sm:text-6xl lg:text-[4.25rem] lg:leading-[1.05]">
                Ronak <span className="text-accent">Talaviya</span>
              </h1>
              <p className="font-heading text-xl font-medium text-foreground/85 sm:text-2xl">
                Full-stack developer &amp; AI systems builder.
              </p>
            </div>

            <p className="max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
              I build practical web applications, computer vision tools, and voice AI interfaces with Next.js, FastAPI, and Python — including{' '}
              <strong className="font-semibold text-foreground">Ornitech</strong>,{' '}
              <strong className="font-semibold text-foreground">MyEntryPass</strong>, and{' '}
              <strong className="font-semibold text-foreground">BolnaSeekho</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                href="/work"
                onClick={() => sound.playClick()}
                className="inline-flex min-h-11 items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-foreground transition-colors hover:bg-accent-hover sm:text-base"
              >
                <span>See my work</span>
                <ArrowRight className="size-4" />
              </Link>

              <a
                href="/Ronak.pdf"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => sound.playChime()}
                className="inline-flex min-h-11 items-center gap-2 rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/40 hover:bg-muted sm:text-base"
              >
                <FileDown className="size-4 text-accent" />
                <span>Resume</span>
              </a>
            </div>
          </div>

          {/* Right Column: Clean Portrait Frame */}
          <div className="flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative aspect-[4/4.5] w-full max-w-[340px] overflow-hidden rounded-3xl border border-border bg-card shadow-lg sm:max-w-[360px]">
              <Image
                src="/Ronak.jpeg"
                alt="Ronak Talaviya"
                fill
                priority
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
