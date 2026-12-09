import type { Metadata } from "next";
import Link from "next/link";
import { Gallery } from "@/components/Gallery";
import { PageHero } from "@/components/PageHero";
import { IRRIGATION_GALLERY } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Irrigation",
  description: "Photos of our irrigation work",
};

export default function IrrigationGalleryPage() {
  return (
    <>
      <PageHero
        kicker="Gallery"
        title="Irrigation photos"
        crumbs={[{ href: "/photo-gallery", label: "Gallery" }]}
        lede={`${IRRIGATION_GALLERY.length} photos of irrigation work and equipment. Tap any photo to view it larger.`}
      >
        <Link className="btn btn-secondary btn-sm" href="/photo-gallery/lighting">
          See lighting photos
        </Link>
      </PageHero>
      <section className="band">
        <Gallery images={IRRIGATION_GALLERY} label="Irrigation" />
      </section>
    </>
  );
}
