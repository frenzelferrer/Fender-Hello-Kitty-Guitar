import Image from 'next/image';

import Hero from '@/components/Hero';

const galleryCards = [
  {
    title: 'Signature Finish',
    body: 'A glossy pink build with soft highlights, polished hardware, and a display-ready silhouette.',
    image: '/images/aquanova/hero/4.png',
  },
  {
    title: 'Hello Kitty Graphic',
    body: 'The playful character artwork gives the instrument its collectible identity and unmistakable charm.',
    image: '/images/aquanova/hero/13.png',
  },
  {
    title: 'Stage Presence',
    body: 'Styled to feel bold on camera, memorable on stage, and instantly recognizable in a launch campaign.',
    image: '/images/aquanova/hero/21.png',
  },
];

const detailPills = [
  'Gloss pink finish',
  'Collector-inspired styling',
  'Hello Kitty body graphic',
  'Statement-piece energy',
  'Playful pop aesthetic',
  'Editorial product launch feel',
];

export default function Page() {
  return (
    <main className="bg-[#050107] text-[#fff7fb]">
      <Hero />

      <section
        id="gallery"
        className="relative overflow-hidden border-t border-white/10 bg-[linear-gradient(180deg,#09030b_0%,#120615_100%)] px-4 py-24 md:px-8 xl:px-12"
      >
        <div className="pointer-events-none absolute inset-0">
          <div className="absolute left-1/2 top-0 h-72 w-72 -translate-x-1/2 rounded-full bg-[#ff4fa3]/12 blur-3xl" />
          <div className="absolute bottom-10 right-10 h-56 w-56 rounded-full bg-[#f59ac2]/10 blur-3xl" />
        </div>

        <div className="relative mx-auto max-w-6xl">
          <div className="mb-12 max-w-3xl">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.36em] text-[#ff9cc8]">
              Gallery
            </p>
            <h2 className="text-3xl font-extrabold tracking-[-0.04em] md:text-5xl">
              A pink icon built to steal the spotlight.
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-white/70 md:text-lg">
              The supporting section now matches the hero with a darker pink palette,
              glassy cards, and content centered around the Fender Hello Kitty guitar.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {galleryCards.map((card) => (
              <article
                key={card.title}
                className="group overflow-hidden rounded-[2rem] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] shadow-[0_16px_80px_rgba(0,0,0,0.28)] backdrop-blur-xl"
              >
                <div className="relative aspect-[4/4.2] overflow-hidden border-b border-white/10 bg-[radial-gradient(circle_at_top,rgba(255,79,163,0.18),transparent_55%),linear-gradient(180deg,#1a0916_0%,#0d0610_100%)]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-contain p-6 transition duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <div className="p-6">
                  <h3 className="mb-3 text-xl font-bold text-[#fff7fb]">
                    {card.title}
                  </h3>
                  <p className="text-sm leading-7 text-white/70">{card.body}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="details"
        className="border-t border-white/10 bg-[linear-gradient(180deg,#09020a_0%,#130612_100%)] px-4 py-24 md:px-8 xl:px-12"
      >
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[2rem] border border-[#ff8fc1]/15 bg-[linear-gradient(180deg,rgba(255,255,255,0.05),rgba(255,255,255,0.02))] p-8 shadow-[0_0_80px_rgba(255,79,163,0.08)] backdrop-blur-xl md:p-10">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.36em] text-[#ff9cc8]">
              Details
            </p>
            <h2 className="mb-4 text-3xl font-extrabold tracking-[-0.04em] md:text-5xl">
              Everything below the hero now belongs to the same pink world.
            </h2>
            <p className="max-w-2xl text-base leading-7 text-white/72 md:text-lg">
              Instead of the old yacht content, this section now supports the Hello Kitty
              guitar story with matching colors, softer gradients, and collectible-focused copy.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              {detailPills.map((pill) => (
                <span
                  key={pill}
                  className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm font-medium text-white/80"
                >
                  {pill}
                </span>
              ))}
            </div>
          </div>

          <aside className="rounded-[2rem] border border-white/10 bg-[rgba(255,255,255,0.04)] p-8 shadow-[0_16px_60px_rgba(0,0,0,0.24)] backdrop-blur-xl md:p-10">
            <p className="text-xs font-semibold uppercase tracking-[0.36em] text-[#ff9cc8]">
              Quick Notes
            </p>

            <div className="mt-6 space-y-5">
              <div>
                <h3 className="text-lg font-bold text-[#fff7fb]">Visual direction</h3>
                <p className="mt-2 text-sm leading-7 text-white/70">
                  Dark plum backgrounds, bright pink accents, and frosted panels keep the
                  lower sections visually connected to the hero sequence.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#fff7fb]">Content direction</h3>
                <p className="mt-2 text-sm leading-7 text-white/70">
                  The copy now frames the guitar as a playful collectible and statement piece
                  instead of a marine-tech product.
                </p>
              </div>

              <div>
                <h3 className="text-lg font-bold text-[#fff7fb]">Next step</h3>
                <p className="mt-2 text-sm leading-7 text-white/70">
                  If you want, you can keep iterating by swapping these cards for pricing,
                  specs, an image gallery, or a buy-now section.
                </p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
