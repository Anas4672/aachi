import type { ImageKey } from '../data/menu';
import { OptimizedImage } from './OptimizedImage';
import { SectionHeading } from './SectionHeading';

interface GalleryEntry {
  imageKey: ImageKey;
  title: string;
  tamilTitle: string;
  alt: string;
}

const GALLERY_ITEMS: GalleryEntry[] = [
  {
    imageKey: 'chicken-65',
    title: 'Crispy Chicken 65',
    tamilTitle: 'சிக்கன் 65',
    alt: 'Crispy fried Tamil Nadu style Chicken 65 topped with curry leaves on a banana leaf',
  },
  {
    imageKey: 'grill-chicken',
    title: 'Flame-Grilled Chicken',
    tamilTitle: 'கிரில் சிக்கன்',
    alt: 'Char-marked grilled chicken served warm with mint chutney and sliced onions',
  },
  {
    imageKey: 'parotta-salna',
    title: 'Parotta & Salna',
    tamilTitle: 'பரோட்டா & சால்னா',
    alt: 'Flaky layered Tamil Nadu parottas served with rich salna gravy and mutton chukka',
  },
  {
    imageKey: 'chicken-tikka',
    title: 'Smoky Chicken Tikka',
    tamilTitle: 'சிக்கன் டிக்கா',
    alt: 'Roasted spiced chicken tikka garnished with fresh coriander and lemon wedges',
  },
  {
    imageKey: 'chicken-shawarma',
    title: 'Chicken Shawarma Roll',
    tamilTitle: 'சிக்கன் ஷவர்மா',
    alt: 'Freshly sliced chicken shawarma wrap stuffed with spiced chicken and garlic sauce',
  },
  {
    imageKey: 'idli-dosa-tiffin',
    title: 'Morning & Evening Tiffin',
    tamilTitle: 'இட்லி & தோசை',
    alt: 'Golden crispy masala dosa and steamed idlis served with chutneys and sambar',
  },
];

export function Gallery() {
  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#FFFEFA] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Food Gallery"
          tamilEyebrow="சுவை காட்சிகள்"
          title="Prepared Fresh for Every Meal"
          description="Representative dish photography showcasing our Tamil Nadu meals, tiffin, biryani, and Aachi Hot King grill counter. Replace with live kitchen photos once confirmed with the owner."
        />

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {GALLERY_ITEMS.map((entry) => (
            <figure
              key={entry.imageKey}
              className="group overflow-hidden rounded-2xl border border-[#E8DDD0] bg-[#FFF5E9] shadow-2xs"
            >
              <OptimizedImage
                imageKey={entry.imageKey}
                alt={entry.alt}
                imgClassName="transition-transform duration-300 group-hover:scale-[1.03]"
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              />
              <figcaption className="flex items-center justify-between gap-2 px-4 py-3">
                <span className="font-display text-base font-semibold text-[#29211D]">
                  {entry.title}
                </span>
                <span
                  lang="ta"
                  className="font-tamil text-xs font-medium text-[#5C514B]"
                >
                  {entry.tamilTitle}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
