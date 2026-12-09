import type { Metadata } from "next";
import Link from "next/link";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/PageHero";
import { LIGHTING_GALLERY } from "@/lib/catalog";

export const metadata: Metadata = { title: "Photos: Lighting" };

export default function LightingGalleryPage() {
  return (
    <>
      <PageHero
        kicker="Gallery"
        title="Landscape lighting photos"
        crumbs={[{ href: "/photo-gallery", label: "Gallery" }]}
        lede={`${LIGHTING_GALLERY.length} photos of lighting we've designed and installed. Tap any photo to view it larger.`}
      >
        <Link className="btn btn-secondary btn-sm" href="/photo-gallery/irrigation">
          See irrigation photos
        </Link>
      </PageHero>
      <section className="band">
        <Gallery images={LIGHTING_GALLERY} label="Lighting" />
      </section>
    </>
  );
}
