import Image from "next/image";
import Link from "next/link";
import Container from "./Container";

const explore = [
  { href: "/hike-fly", label: "Hike & Fly" },
  { href: "/tandem", label: "Tandem" },
  { href: "/course", label: "Course" },
];

const shop = [
  { href: "/gear", label: "Gear" },
  { href: "/apparel", label: "Apparel" },
  { href: "/blog", label: "Blog" },
];

export default function Footer() {
  return (
    <footer className="mt-24 border-t border-navy/10 bg-navy text-white">
      <Container className="grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div className="flex flex-col gap-4">
          <Link href="/" className="flex items-center gap-2">
            <Image
              src="/images/logo.jpg"
              alt="Hike & Fly Asia logo"
              width={40}
              height={40}
              className="h-10 w-10 rounded-full object-cover"
            />
            <span className="font-display text-base font-bold">Hike &amp; Fly Asia</span>
          </Link>
          <p className="max-w-xs text-sm text-white/60">
            Tandem flights, hike &amp; fly trips, courses, and gear across Thailand and Southeast Asia.
          </p>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Explore</h3>
          <ul className="flex flex-col gap-2 text-sm text-white/70">
            {explore.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Shop &amp; Read</h3>
          <ul className="flex flex-col gap-2 text-sm text-white/70">
            {shop.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="hover:text-white">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="mb-4 text-sm font-semibold uppercase tracking-widest text-gold">Contact</h3>
          <ul className="flex flex-col gap-2 text-sm text-white/70">
            <li>Chiang Mai, Thailand</li>
            <li>
              <a href="mailto:fly@hikeandfly.asia" className="hover:text-white">
                fly@hikeandfly.asia
              </a>
            </li>
            <li>
              <a href="https://www.hikeandfly.asia" className="hover:text-white">
                www.hikeandfly.asia
              </a>
            </li>
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact form &rarr;
              </Link>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10 py-6">
        <Container className="flex flex-col items-center justify-between gap-2 text-xs text-white/50 sm:flex-row">
          <span>&copy; {new Date().getFullYear()} Hike &amp; Fly Asia. All rights reserved.</span>
          <span>Fly safe. Fly Asia.</span>
        </Container>
      </div>
    </footer>
  );
}
