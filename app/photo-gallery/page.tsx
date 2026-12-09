import type { Metadata } from "next";
import Link from "next/link";
import { Icon } from "@/components/Icon";
import { PageHero } from "@/components/PageHero";
import { IRRIGATION_GALLERY, LIGHTING_GALLERY } from "@/lib/catalog";

export const metadata: Metadata = { title: "Photo Gallery" };

const albums = [
  { href: "/photo-gallery/irrigation", title: "Irrigation", cover: IRRIGATION_GALLERY[3], count: IRRIGATION_GALLERY.length },
  { href: "/photo-gallery/lighting", title: "Landscape lighting", cover: LIGHTING_GALLERY[22], count: LIGHTING_GALLERY.length },
];

export default function GalleryIndexPage() {
  return (
    <>
      <PageHero kicker="Gallery" title="Photo gallery" lede="Recent irrigation and landscape lighting work around metro Atlanta." />
      <section className="band">
        <div className="cards-2">
          {albums.map((a) => (
            <Link className="card" key={a.href} href={a.href}>
              <div className="card-media">
                <img src={a.cover} alt="" loading="lazy" />
              </div>
              <h3>{a.title}</h3>
              <p>{a.count} photos</p>
              <span className="more">
                Open album
                <Icon name="arrow" size={16} />
              </span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
