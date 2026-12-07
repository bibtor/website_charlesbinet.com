import type { ReactNode } from "react";
import Head from "next/head";
import Link from "next/link";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

const SITE = "https://www.charlesbinet.com";

// Element styles for the document body (no typography plugin in this repo).
const PROSE = [
  "mt-14 sm:mt-20",
  "[&_h1]:text-[32px] [&_h1]:leading-[1.15] [&_h1]:font-medium [&_h1]:tracking-[-0.02em] [&_h1]:text-white [&_h1]:mb-6 sm:[&_h1]:text-[40px]",
  "[&_h2]:text-[19px] [&_h2]:font-medium [&_h2]:text-white [&_h2]:mt-12 [&_h2]:mb-3",
  "[&_h3]:text-[19px] [&_h3]:font-medium [&_h3]:text-white [&_h3]:mt-8 [&_h3]:mb-1",
  "[&_p]:mb-4",
  "[&_ul]:mb-4 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:mb-2 [&_li]:pl-1 [&_li::marker]:text-white/30",
  "[&_strong]:font-medium [&_strong]:text-white",
  "[&_a]:text-white [&_a]:underline [&_a]:decoration-white/30 [&_a]:underline-offset-4 [&_a]:break-words hover:[&_a]:decoration-white",
].join(" ");

type Props = {
  title: string;
  description: string;
  path: string;
  children: ReactNode;
};

/** Plain document page for app pages (privacy, support): dark, Inter, 19px body, ~680px column. */
export function DocLayout({ title, description, path, children }: Props) {
  const url = `${SITE}${path}`;
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="theme-color" content="#0D0D0F" />
        <meta name="description" content={description} />
        <link rel="canonical" href={url} />
        <meta property="og:type" content="website" />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <meta property="og:url" content={url} />
        <meta property="og:image" content={`${SITE}/avatar.jpeg`} />
        <meta name="twitter:card" content="summary" />
        <meta name="twitter:title" content={title} />
        <meta name="twitter:description" content={description} />
      </Head>
      <main
        className={`${inter.className} min-h-screen bg-[#0D0D0F] text-white/50 text-[19px] leading-[1.5] tracking-[-0.01em]`}
      >
        <div className="mx-auto max-w-[680px] px-5 pt-6 pb-24 sm:px-8 sm:pt-10">
          <Link
            href="/"
            className="text-[13px] font-medium tracking-[0.02em] text-white/40 transition-colors hover:text-white"
          >
            Charles Binet
          </Link>
          <article className={PROSE}>{children}</article>
        </div>
      </main>
    </>
  );
}

export function Mail({ address }: { address: string }) {
  return <a href={`mailto:${address}`}>{address}</a>;
}
