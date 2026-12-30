import { useRef } from 'react';
import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { CalendarCheck, Info } from 'lucide-react';
import { restaurant } from '../data/restaurant';
import { SectionHeading } from './SectionHeading';

export function AboutHeritage() {
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  const imgY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%']);

  return (
    <section
      ref={sectionRef}
      id="story"
      aria-labelledby="story-heading"
      className="border-y border-[#E8DDD0] bg-[#FFF5E9]/55 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Full-Frame Editorial Photograph Band with Subtle Scroll Motion */}
        <div className="relative overflow-hidden rounded-3xl shadow-md aspect-[16/9] lg:h-[440px] lg:w-full">
          <motion.picture
            style={shouldReduceMotion ? undefined : { y: imgY, scale: 1.06 }}
            className="block h-full w-full"
          >
            <source
              srcSet="/images/banana-leaf-meals-800.webp 800w, /images/banana-leaf-meals.webp 1080w"
              type="image/webp"
              sizes="(max-width: 768px) 94vw, 1080px"
            />
            <img
              src="/images/banana-leaf-meals.jpg"
              alt="Traditional Tamil Nadu vegetarian meals served on a fresh green banana leaf with sambar, kuzhambu, rasam, and poriyal"
              width={1080}
              height={810}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </motion.picture>
        </div>

        {/* Clean Two-Column Editorial Copy Below Photo */}
        <div className="mt-10 grid gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <SectionHeading
              headingId="story-heading"
              eyebrow="Our Story & Tradition"
              tamilEyebrow="தமிழ் பாரம்பரிய விருந்தோம்பல்"
              title={restaurant.story.title}
            />
          </div>

          <div className="space-y-5 lg:col-span-7">
            <div className="space-y-4 text-base leading-relaxed text-[#5C514B]">
              {restaurant.story.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            <div className="flex items-start gap-3 border-t border-[#E8DDD0] pt-5">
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

            <p className="inline-flex items-start gap-2 text-xs text-[#5C514B]">
              <Info className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#B7472A]" aria-hidden="true" />
              <span>{restaurant.story.placeholderNotice}</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
