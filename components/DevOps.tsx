'use client';

import { motion } from 'framer-motion';
import { ChevronRight, Server } from 'lucide-react';
import { capabilities, environments, pipeline } from '@/data/devops';
import Reveal, { ease } from './Reveal';
import SectionHeading from './SectionHeading';

export default function DevOps() {
  return (
    <section id="devops" aria-labelledby="devops-title" className="border-y border-line bg-surface py-24 md:py-32">
      <div className="container-page">
        <SectionHeading
          id="devops-title"
          label="05 — DevOps & infrastructure"
          title="From commit to production, the same way every time."
          intro="The delivery workflow behind the applications: containerized, pipeline-built, registry-backed and deployed to Kubernetes."
        />

        {/* Workflow */}
        <Reveal>
          <figure className="rounded-md border border-line bg-bg p-4 shadow-card sm:p-5 md:p-8">
            <figcaption className="mb-6 flex items-center justify-between font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">
              <span>Fig. 02 — Deployment workflow</span>
              <span className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-accent" /> CI/CD
              </span>
            </figcaption>

            <ol className="relative grid gap-4 pl-7 lg:grid-cols-6 lg:gap-0 lg:pl-0">
              <span aria-hidden className="absolute top-2 bottom-2 left-[7px] w-px bg-line-strong lg:hidden" />
              {pipeline.map((step, i) => (
                <motion.li
                  key={step.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: i * 0.1, ease }}
                  className="relative lg:block"
                >
                  <span aria-hidden className="absolute top-5 -left-7 grid size-[15px] place-items-center rounded-full border border-accent bg-bg lg:hidden">
                    <span className="size-[7px] rounded-full bg-accent" />
                  </span>
                  <div data-spotlight className="rounded-md border border-line bg-surface p-4 transition-colors hover:border-accent/60 lg:mx-1.5">
                    <p className="font-mono text-[10.5px] tracking-[0.14em] text-accent uppercase">
                      {String(i + 1).padStart(2, '0')} · {step.label}
                    </p>
                    <p className="mt-2 font-display text-[17px] leading-tight font-medium">{step.tool}</p>
                    <p className="mt-2 text-[13px] leading-snug text-muted">{step.note}</p>
                  </div>
                  {i < pipeline.length - 1 && (
                    <ChevronRight aria-hidden size={16} className="hidden text-accent lg:absolute lg:top-1/2 lg:-right-2 lg:z-10 lg:block lg:-translate-y-1/2 lg:rounded-full lg:bg-bg" />
                  )}
                </motion.li>
              ))}
            </ol>

            {/* Environments */}
            <div className="mt-8 border-t border-dashed border-line pt-6">
              <p className="font-mono text-[10.5px] tracking-[0.14em] text-muted uppercase">Promoted across environments</p>
              <ol className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
                {environments.map((env, i) => (
                  <li key={env} className="flex items-center gap-3 sm:flex-1">
                    <div className={`flex flex-1 items-center gap-3 rounded-md border px-4 py-3 text-sm ${i === environments.length - 1 ? 'border-accent text-accent' : 'border-line-strong'}`}>
                      <Server size={15} aria-hidden />
                      {env}
                      {i === environments.length - 1 && (
                        <span className="relative ml-auto flex size-2">
                          <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-50" />
                          <span className="relative inline-flex size-2 rounded-full bg-accent" />
                        </span>
                      )}
                    </div>
                    {i < environments.length - 1 && <ChevronRight aria-hidden size={16} className="hidden text-muted sm:block" />}
                  </li>
                ))}
              </ol>
            </div>
          </figure>
        </Reveal>

        {/* Capabilities */}
        <Reveal className="mt-10 grid gap-px overflow-hidden rounded-md border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
          {capabilities.map((c) => (
            <div key={c.title} data-spotlight className="bg-bg p-6 transition-colors hover:bg-surface">
              <h3 className="font-display text-lg font-medium">{c.title}</h3>
              <p className="mt-2 text-[14px] leading-relaxed text-muted">{c.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
