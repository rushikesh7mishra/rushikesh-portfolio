
import { Mail, MapPin } from "lucide-react";

const socialLinks = [
  {
    name: "LinkedIn",
    href: "https://linkedin.com/in/rushikesh-mishra",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M20.45 2H3.55C2.69 2 2 2.68 2 3.52v16.96c0 .84.69 1.52 1.55 1.52h16.9c.86 0 1.55-.68 1.55-1.52V3.52c0-.84-.69-1.52-1.55-1.52ZM8.06 18.34H5.1V9h2.96v9.34ZM6.58 7.73a1.71 1.71 0 1 1 0-3.42 1.71 1.71 0 0 1 0 3.42Zm12.26 10.61h-2.95v-4.54c0-1.08-.02-2.47-1.5-2.47-1.5 0-1.73 1.17-1.73 2.39v4.62H9.7V9h2.84v1.28h.04c.4-.73 1.36-1.5 2.8-1.5 3 0 3.56 1.97 3.56 4.53v5.03Z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com/rushikesh7mishra",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.56.1.76-.24.76-.54v-2.1c-3.1.68-3.75-1.32-3.75-1.32-.5-1.29-1.24-1.63-1.24-1.63-1.01-.69.08-.68.08-.68 1.12.08 1.71 1.15 1.71 1.15 1 .1.75 2.63 3.44 1.87.1-.72.4-1.21.7-1.49-2.48-.28-5.09-1.24-5.09-5.51 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.06 1.14a10.65 10.65 0 0 1 5.57 0c2.13-1.44 3.06-1.14 3.06-1.14.61 1.54.23 2.68.12 2.96.72.78 1.14 1.78 1.14 3.01 0 4.28-2.61 5.22-5.1 5.5.4.35.75 1.03.75 2.08v3.12c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
      </svg>
    ),
  },
  {
    name: "Email",
    href: "mailto:rushikeshmishra7@gmail.com",
    icon: <Mail size={20} />,
  },
  {
    name: "Instagram",
    href: "https://www.instagram.com/mishra.rushikesh?bqrl=amNzNmJyOG1uZHNi",
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="h-5 w-5">
        <rect x="3" y="3" width="18" height="18" rx="5" />
        <circle cx="12" cy="12" r="4" />
        <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
      </svg>
    ),
  },
  {
    name: "Twitter / X",
    href: "https://x.com/RushikeshMishr8",
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
        <path d="M18.9 2H22l-6.78 7.75L23.2 22h-6.25l-4.9-7.5L5.48 22H2.34l7.25-8.29L1.8 2h6.4l4.43 6.97L18.9 2Zm-1.1 18h1.73L7.27 3.89H5.4L17.8 20Z" />
      </svg>
    ),
  },
];

export default function Footer() {
  return (
    <footer className="bg-[#101010] px-6 pb-8 pt-16">
      <div className="mx-auto max-w-7xl">

        <div className="grid gap-10 border-b border-[#C6A15B]/20 pb-12 md:grid-cols-3 md:gap-16">

          {/* About */}
          <div>
            <h3 className="font-serif text-2xl font-semibold text-[#F1E8D7]">
              Rushikesh Mishra
            </h3>

            <p className="mt-4 max-w-md text-sm leading-8 text-[#A99D8B]">
              AI Full Stack Developer focused on building intelligent
              applications, AI agents and scalable software solutions.
              Passionate about turning ideas into impactful products.
            </p>
          </div>

          {/* Connect */}
          <div>
            <p className="mb-6 text-sm font-semibold tracking-[0.2em] text-[#C6A15B]">
              CONNECT
            </p>

            <div className="flex flex-wrap items-center gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target={social.name === "Email" ? undefined : "_blank"}
                  rel={social.name === "Email" ? undefined : "noreferrer"}
                  aria-label={social.name}
                  title={social.name}
                  className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#C6A15B]/15 bg-[#171512] text-[#A99D8B] transition duration-300 hover:-translate-y-1 hover:border-[#C6A15B] hover:bg-[#C6A15B] hover:text-[#101010]"
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <p className="mb-6 text-sm font-semibold tracking-[0.2em] text-[#C6A15B]">
              CONTACT
            </p>

            <a
              href="mailto:rushikeshmishra7@gmail.com"
              className="flex items-center gap-3 text-sm text-[#D5C9B5] transition hover:text-[#C6A15B]"
            >
              <Mail size={17} className="text-[#C6A15B]" />
              rushikeshmishra7@gmail.com
            </a>

            <div className="mt-5 flex items-center gap-3 text-sm text-[#A99D8B]">
              <MapPin size={17} className="text-[#C6A15B]" />
              Odisha, India
            </div>
          </div>
        </div>

        {/* Copyright */}
        <div className="pt-7 text-center">
          <p className="text-sm text-[#77716A]">
            © 2026 Rushikesh Mishra. All rights reserved.
          </p>
        </div>

      </div>
    </footer>
  );
}
