import Link from 'next/link';
import { StarIcon, DiscordIcon, InstagramIcon, TikTokIcon } from './Icons';

export default function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto grid w-[min(82rem,94vw)] gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-royal to-midnight text-gold">
              <StarIcon className="h-[18px] w-[18px]" filled />
            </span>
            <span className="font-display text-sm uppercase tracking-[0.18em] text-star">
              Star Town Cards
            </span>
          </div>
          <p className="mt-4 max-w-xs text-sm text-mist-dim">
            Where legends are collected. Graded grails, sealed vaults, and the
            chase you&rsquo;ll never forget.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              { Icon: DiscordIcon, label: 'Discord' },
              { Icon: InstagramIcon, label: 'Instagram' },
              { Icon: TikTokIcon, label: 'TikTok' },
            ].map(({ Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={`Star Town Cards on ${label}`}
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-line text-mist transition-all duration-300 hover:border-cyan/60 hover:text-cyan"
              >
                <Icon className="h-4.5 w-4.5 h-[18px] w-[18px]" />
              </a>
            ))}
          </div>
        </div>

        {[
          {
            head: 'Shop',
            links: [
              ['The Vault', '/collections'],
              ['Graded Cards', '/collections?kind=graded'],
              ['Sealed Product', '/collections?kind=sealed'],
              ['Mystery Boxes', '/collections?kind=mystery'],
            ],
          },
          {
            head: 'Collect',
            links: [
              ['Our Story', '/about'],
              ['Community', '/#community'],
              ['Live Breaks', '/#community'],
              ['Rewards', '/#premium'],
            ],
          },
          {
            head: 'Support',
            links: [
              ['Contact', '#'],
              ['Shipping', '#'],
              ['Authenticity', '/about'],
              ['Returns', '#'],
            ],
          },
        ].map((col) => (
          <nav key={col.head} aria-label={col.head}>
            <h3 className="font-body text-xs font-bold uppercase tracking-[0.24em] text-star">
              {col.head}
            </h3>
            <ul className="mt-4 grid gap-2.5">
              {col.links.map(([label, href]) => (
                <li key={label}>
                  <Link
                    href={href}
                    className="text-sm text-mist-dim transition-colors duration-300 hover:text-cyan"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        ))}
      </div>
      <div className="border-t border-line py-6">
        <div className="mx-auto flex w-[min(82rem,94vw)] flex-wrap items-center justify-between gap-3 text-xs text-mist-dim">
          <p>© {new Date().getFullYear()} Star Town Cards. All grails reserved.</p>
          <p className="tracking-wide">Crafted among the stars.</p>
        </div>
      </div>
    </footer>
  );
}
