import { motion } from 'framer-motion';
import { CalendarCheck, Info } from 'lucide-react';
import { restaurant } from '../data/restaurant';
import { OptimizedImage } from './OptimizedImage';
import { SectionHeading } from './SectionHeading';

export function AboutHeritage() {
  return (
    <section
      id="story"
      aria-labelledby="story-heading"
      className="border-y border-[#E8DDD0] bg-[#FFF5E9]/65 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Photograph */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-3xl border border-[#E8DDD0] bg-[#FFFEFA] p-2 shadow-sm sm:p-3">
              <OptimizedImage
                imageKey="banana-leaf-meals"
                alt="Traditional Tamil Nadu vegetarian meals served on a fresh green banana leaf with sambar, kuzhambu, rasam, and poriyal"
                className="rounded-2xl"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>

          {/* Story Content */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.35, delay: 0.05, ease: 'easeOut' }}
            className="lg:col-span-6"
          >
            <SectionHeading
              eyebrow="Our Story & Tradition"
              tamilEyebrow="தமிழ் பாரம்பரிய விருந்தோம்பல்"
              title={restaurant.story.title}
            />

            <div className="mt-5 space-y-4 text-base leading-relaxed text-[#5C514B]">
              {restaurant.story.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Signboard Pre-Order Catering Highlight */}
            <div className="mt-6 rounded-2xl border border-[#E8DDD0] bg-[#FFFEFA] p-4 sm:p-5">
              <div className="flex items-start gap-3">
                <CalendarCheck
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#B7472A]"
                  aria-hidden="true"
                />
                <div>
                  <p
                    lang="ta"
                    className="font-tamil text-sm font-semibold text-[#29211D]"
                  >
                    “{restaurant.story.cateringTamilNotice}”
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#5C514B]">
                    {restaurant.story.cateringEnglishNotice}
                  </p>
                </div>
              </div>
            </div>

            {/* Transparent Draft Notice */}
            <p className="mt-4 inline-flex items-start gap-2 rounded-xl bg-[#FFFEFA] px-3 py-2 text-xs text-[#5C514B] border border-[#E8DDD0]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B7472A]" aria-hidden="true" />
              <span>{restaurant.story.placeholderNotice}</span>
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
