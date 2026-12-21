import Image from 'next/image';
import Link from 'next/link';
import styles from './DesignGallery.module.css';

type GalleryItem = {
  title: string;
  image: string;
  width: number;
  height: number;
  animated?: boolean;
  link: string;
};

const galleryItems: GalleryItem[] = [
  {
    title: "Momentum",
    image: "/gallery/momentum2.webp",
    width: 1800,
    height: 1013,
    link: "https://momentum.place/"
  },
  {
    title: "Mustangs Network",
    image: "/gallery/mustangs.png",
    width: 10880,
    height: 6142,
    link: "https://mustangs.network/"
  },
  {
    title: "Afore Grants",
    image: "/gallery/afore.png",
    width: 5633,
    height: 5633,
    link: "https://grants.afore.vc/"
  },
  {
    title: "Alchemy",
    image: "/gallery/alchemy.png",
    width: 1080,
    height: 1360,
    link: "https://lu.ma/75qc0lv2/"
  },
  {
    title: "SOLO",
    image: "/gallery/SOLO.webp",
    width: 1000,
    height: 569,
    animated: true,
    link: "https://solo-founding.vercel.app/"
  },
  {
    title: "Momentum",
    image: "/gallery/momentum.webp",
    width: 1000,
    height: 608,
    animated: true,
    link: "https://momentum.place/"
  },
  {
    title: "Empa",
    image: "/gallery/empa.png",
    width: 3840,
    height: 2007,
    link: "https://github.com/mlekhi/empa"
  },
  {
    title: "Alchemy",
    image: "/gallery/alchemy-2.png",
    width: 2160,
    height: 2896,
    link: "https://lu.ma/75qc0lv2/"
  },
  {
    title: "House Western",
    image: "/gallery/houseWestern.png",
    width: 3022,
    height: 1706,
    link: "https://www.housewestern.ca/"
  },
  {
    title: "Stupid Hackathon",
    image: "/gallery/stupid-hackathon.webp",
    width: 1000,
    height: 562,
    animated: true,
    link: "https://luma.com/9qwilan6"
  }
];

export default function DesignGallery() {
  return (
    <div className={styles.masonryGrid}>
      {galleryItems.map(item => (
        <div 
          key={`${item.image}-${item.title}`} 
          className={styles.masonryItem}
        >
          <Link 
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="block relative w-full group"
          >
            <div className="relative w-full overflow-hidden aspect-auto">
              <Image
                src={item.image}
                alt={item.title}
                width={item.width}
                height={item.height}
                sizes="(max-width: 767px) 100vw, (min-width: 1920px) 864px, 50vw"
                className="w-full h-auto transition-all duration-500 hover:scale-105"
                loading="lazy"
                unoptimized={item.animated}
              />
            </div>
          </Link>
        </div>
      ))}
    </div>
  );
} 