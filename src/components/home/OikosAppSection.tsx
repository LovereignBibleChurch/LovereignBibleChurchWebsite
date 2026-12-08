import Image from "next/image"
import { ArrowUpRight, Check } from "lucide-react"

const features = [
  "See what's up next and set reminders, so you never miss a service.",
  "Start every morning with a Word for Today.",
  "Read the Bible and enjoy messages and worship picked for you.",
]

function AppleLogo() {
  return (
    <svg viewBox="0 0 384 512" className="h-7 w-7 shrink-0 fill-white" aria-hidden="true">
      <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
    </svg>
  )
}

function GooglePlayLogo() {
  return (
    <svg viewBox="0 0 512 512" className="h-7 w-7 shrink-0" aria-hidden="true">
      <path fill="#00D7FE" d="M48 59.5v393c0 8.6 3.4 15.6 8.9 20.2L271.5 256 56.9 39.3C51.4 43.9 48 50.9 48 59.5z" />
      <path fill="#FFCE00" d="M345.7 330.2 271.5 256l74.2-74.2 89.6 51c25.6 14.6 25.6 38.4 0 53z" />
      <path fill="#FF3A44" d="M345.7 330.2 271.5 256 56.9 472.7c7.9 6.7 20.6 7.6 34.9-.5z" />
      <path fill="#00F076" d="M345.7 181.8 91.8 39.8c-14.3-8.1-27-7.2-34.9-.5L271.5 256z" />
    </svg>
  )
}

const stores = [
  {
    href: "https://apps.apple.com/app/id6841436835",
    label: "Download Oikos on the App Store",
    topLine: "Download on the",
    name: "App Store",
    Logo: AppleLogo,
  },
  {
    href: "https://play.google.com/store/apps/details?id=com.lbc.oikos",
    label: "Get Oikos on Google Play",
    topLine: "Get it on",
    name: "Google Play",
    Logo: GooglePlayLogo,
  },
]

export default function OikosAppSection() {
  return (
    <section
      aria-labelledby="oikos-app-heading"
      className="relative isolate overflow-hidden border-b border-white/10 bg-[#0b0b0a] py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-1/2 -z-10 h-[36rem] w-[36rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#d8b267]/[0.07] blur-3xl"
      />

      <div className="mx-auto grid max-w-5xl items-center gap-14 px-6 md:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] md:gap-16 md:px-8">
        <div className="order-2 flex justify-center md:order-1">
          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute -bottom-3 left-1/2 h-8 w-[85%] -translate-x-1/2 rounded-[50%] bg-black/70 blur-2xl"
            />
            <Image
              src="/hero/lbc-mockup-app-transparent.png"
              alt="The Oikos app home screen, showing the next service, Word for Today and the app's menu"
              width={887}
              height={1774}
              sizes="(min-width: 768px) 19rem, (min-width: 640px) 17.5rem, 15.5rem"
              className="relative h-auto w-[15.5rem] drop-shadow-[0_30px_60px_rgba(0,0,0,0.65)] sm:w-[17.5rem] md:w-[19rem]"
            />
          </div>
        </div>

        <div className="order-1 md:order-2">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#d8b267]">Now Available</p>
          <h2
            id="oikos-app-heading"
            className="mt-4 text-balance font-display text-3xl font-semibold leading-tight text-white md:text-4xl"
          >
            Church Life, in the Palm of Your Hand
          </h2>
          <p className="mt-4 max-w-xl text-lg italic leading-8 text-white/60">
            Oikos means household. Our new app brings the Lovereign family together, so you can stay close to the
            Word and to one another, all week long.
          </p>

          <ul className="mt-8 divide-y divide-white/10 border-y border-white/10">
            {features.map((feature) => (
              <li key={feature} className="flex gap-4 py-4 leading-7 text-white/75">
                <Check className="mt-1 h-5 w-5 shrink-0 text-[#d8b267]" aria-hidden="true" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>

          <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            {stores.map(({ href, label, topLine, name, Logo }) => (
              <a
                key={name}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="group flex min-h-[3.5rem] items-center gap-3 rounded-[10px] border border-white/20 bg-black px-5 py-2.5 text-white transition-colors hover:border-[#d8b267] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d8b267] focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0b0a] sm:min-w-[12.5rem]"
              >
                <Logo />
                <span className="flex flex-col whitespace-nowrap leading-tight">
                  <span className="text-[11px] text-white/70">{topLine}</span>
                  <span className="text-lg font-semibold">{name}</span>
                </span>
                <ArrowUpRight
                  className="ml-auto h-4 w-4 shrink-0 self-start text-white/40 transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-[#f0cf82]"
                  aria-hidden="true"
                />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
