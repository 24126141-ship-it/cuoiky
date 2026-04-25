import Link from "next/link";
import { inter } from "@/lib/fonts";

const footerLinks = [
  { href: "#", label: "Contact" },
  { href: "#", label: "All stores" },
  { href: "#", label: "Privacy and data protection policy" },
];

const socialChips = [
  { label: "IG", bg: "bg-[radial-gradient(circle_at_30%_107%,#fdf497_0%,#fdf497_6%,#fd5949_45%,#d6249f_60%,#285AEB_90%)]", text: "text-white" },
  { label: "f", bg: "bg-[#1b4fff]", text: "text-white" },
  { label: "M", bg: "bg-[#f1f3f4]", text: "text-[#ea4335]" },
];

function EnvelopeIcon() {
  return (
    <svg aria-hidden="true" className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7">
      <path d="M3.5 6.5h17v11h-17z" />
      <path d="M4.5 8l7.5 6 7.5-6" />
    </svg>
  );
}

export function SiteFooter() {
  return (
    <footer className="mt-16 bg-white">
      <div className="bg-black text-white">
        <div className="mx-auto flex w-full max-w-[1280px] flex-col gap-5 px-4 py-5 sm:px-6 lg:hidden">
          <nav className={`${inter.className} flex flex-wrap gap-x-5 gap-y-2 text-[12px] font-light uppercase tracking-[0.08em]`}>
            {footerLinks.map((item) => (
              <Link key={item.label} href={item.href} className="transition-colors hover:text-white/85">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <EnvelopeIcon />
            <a href="mailto:owlhome@gmail.com" className={`${inter.className} text-[14px] font-medium`}>
              owlhome@gmail.com
            </a>
          </div>

          <div className="flex items-center justify-between gap-4">
            <p className={`${inter.className} text-[12px] text-white/85`}>Follow us on:</p>
            <div className="flex items-center gap-2">
              {socialChips.map((item) => (
                <span
                  key={item.label}
                  className={`flex h-8 w-8 items-center justify-center rounded-[8px] ${item.bg} ${item.text}`}
                >
                  <span className={`${inter.className} text-[14px] font-semibold`}>{item.label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="relative mx-auto hidden h-[127px] w-full max-w-[1280px] lg:block">
          <nav className={`${inter.className} absolute left-[18px] top-[24px] flex items-center gap-[30px] text-[19px] font-light uppercase tracking-[0.06em] text-white`}>
            {footerLinks.map((item) => (
              <Link key={item.label} href={item.href} className="leading-none transition-colors hover:text-white/85">
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="absolute left-[18px] top-[83px] flex items-center gap-[10px] text-white">
            <EnvelopeIcon />
            <a href="mailto:owlhome@gmail.com" className={`${inter.className} text-[16px] font-medium leading-none tracking-[-0.02em]`}>
              owlhome@gmail.com
            </a>
          </div>

          <div className="absolute right-[18px] top-[40px] flex flex-col items-end gap-[16px]">
            <p className={`${inter.className} text-[14px] leading-none text-white`}>
              Follow us on:
            </p>

            <div className="flex items-center gap-[13px]">
              {socialChips.map((item) => (
                <span
                  key={item.label}
                  className={`flex items-center justify-center rounded-[8px] ${item.bg} ${item.text} ${
                    item.label === "IG" ? "h-[30px] w-[30px]" : item.label === "f" ? "h-[29px] w-[29px]" : "h-[31px] w-[31px]"
                  }`}
                >
                  <span className={`${inter.className} text-[15px] font-semibold leading-none`}>{item.label}</span>
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
