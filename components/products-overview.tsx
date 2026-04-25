import Image from "next/image";
import Link from "next/link";
import { categoryMap } from "@/lib/categories";
import { cormorant, roboto } from "@/lib/fonts";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";

const featuredImages = [
  { src: "/category/products-elegant.jpeg", label: "Elegant" },
  { src: "/category/products-luxury.jpeg", label: "Luxury" },
  { src: "/category/products-timeless.jpeg", label: "Timeless" },
];

const sections = [
  { title: "Livingroom", items: ["sofa", "tables-chairs", "tv-cabinets"] },
  { title: "Home Office", items: ["office", "office-chairs", "bookshelf"] },
  { title: "Kitchen", items: ["dining-table-chairs"] },
  { title: "Bedroom", items: ["bed", "wardrobe"] },
  { title: "Bathroom", items: ["bath", "mirror"] },
];

export function ProductsOverview() {
  return (
    <div className="min-h-screen bg-[#fffdfb] text-black">
      <SiteHeader />
      <main className="mx-auto w-full max-w-[1280px] px-5 pb-0 pt-8 sm:px-8 lg:px-10 lg:pt-9">
        <section className="grid gap-8 lg:grid-cols-[392px_minmax(0,1fr)] lg:gap-10">
          <div className="space-y-7 pt-2 lg:pt-[22px]">
            <p className={`${roboto.className} text-[11px] uppercase tracking-[0.24em] text-black/50`}>Products</p>
            <div className="space-y-[18px]">
              {sections.map((section) => (
                <div key={section.title} className="space-y-[10px]">
                  <h2 className={`${roboto.className} text-[24px] font-bold uppercase tracking-[0.08em] text-[#111] sm:text-[28px] lg:text-[31px]`}>
                    {section.title}
                  </h2>
                  <div className="space-y-[6px]">
                    {section.items.map((slug) => {
                      const category = categoryMap.get(slug);
                      if (!category) return null;

                      return (
                        <Link
                          key={slug}
                          href={`/category/${slug}`}
                          className={`${roboto.className} block text-[20px] uppercase tracking-[0.08em] text-[#111] transition-colors hover:text-black/60 sm:text-[22px] lg:text-[24px]`}
                        >
                          {category.heading}
                        </Link>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-3 lg:gap-[24px]">
            {featuredImages.map((image, index) => (
              <div key={image.label} className="relative overflow-hidden bg-[#f3ece7]">
                <div className={`relative min-h-[420px] ${index === 0 ? "aspect-[236/908]" : index === 1 ? "aspect-[236/886]" : "aspect-[236/923]"}`}>
                  <Image
                    src={image.src}
                    alt={image.label}
                    fill
                    sizes="(max-width: 640px) 100vw, 33vw"
                    className="object-cover object-center"
                    priority={index === 0}
                  />
                </div>
                <p
                  className={`${cormorant.className} pointer-events-none absolute bottom-3 left-1/2 -translate-x-1/2 text-center text-[34px] uppercase tracking-[0.08em] text-[#f3ece7] sm:text-[38px] lg:text-[41px]`}
                >
                  {image.label}
                </p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </div>
  );
}
