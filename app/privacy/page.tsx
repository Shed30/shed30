import type { Metadata } from "next";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: "Privacy statement | Shed30",
  description: "How Shed30 collects, uses and looks after the personal information you share through shed30.com.",
  alternates: { canonical: "/privacy" },
};

const H2 = "m-0 mt-8 mb-2 text-[24px] leading-tight font-extrabold text-navy";

export default function Privacy() {
  return (
    <div className="bg-notebook relative overflow-x-clip pb-2">
      <SiteHeader />
      <main id="main" className="mx-auto max-w-[1200px] px-3.5 py-12 md:px-8 md:py-16">
        <article className="sheet mx-auto max-w-[780px] px-6 pt-10 pb-12 md:px-12">
          <p className="m-0 font-mono text-[15px] text-teal-dark">Last updated 4 December 2026</p>
          <h1 className="m-0 mt-2 text-[34px] leading-tight font-extrabold text-navy md:text-[44px]">Privacy statement</h1>

          <p className="mt-5">
            Shed30 is run by Cheryl Tyler in Aotearoa New Zealand. This statement explains what personal information
            this website collects, why, and what happens to it. It follows the Privacy Act 2020.
          </p>

          <h2 className={H2}>What I collect</h2>
          <ul className="m-0 pl-5">
            <li>
              <strong>Contact form:</strong> your name, email address, the topic you choose (if any) and your message.
            </li>
            <li>
              <strong>Design Studio early access list:</strong> your email address and, if you add it, a note about
              the learning design work you do.
            </li>
            <li>
              <strong>Site Starter:</strong> your name, email address, phone number (if you add it), business name and
              location, your answers about your business and the website you want, your design and colour choices, and
              any logo and photos you upload.
            </li>
            <li>
              <strong>Email:</strong> anything you send to cheryl@shed30.com.
            </li>
          </ul>
          <p>
            The website doesn&apos;t use tracking cookies, advertising tools or visitor statistics, and the fonts are
            hosted on this site rather than loaded from Google.
          </p>
          <p>
            While you fill in the Site Starter, your answers are saved in your own browser so you don&apos;t lose them
            if you leave the page. They stay on your device until you send them or press &ldquo;Start again&rdquo;.
          </p>

          <h2 className={H2}>Why I collect it</h2>
          <ul className="m-0 pl-5">
            <li>To reply to your enquiry and talk with you about your project.</li>
            <li>To prepare your website, quote and, if you go ahead, build the site.</li>
            <li>To let you know when the Learning Design Studio opens, if you joined the list.</li>
          </ul>
          <p>
            I won&apos;t add you to a newsletter, sell your details or share them with anyone for marketing. If you
            join the Design Studio list, I&apos;ll only email you about the Studio, and you can ask to come off the
            list at any time.
          </p>

          <h2 className={H2}>Photos and logos you upload</h2>
          <p>
            Only upload photos you took yourself or have permission to use. If people can be recognised in a photo,
            please make sure they&apos;re happy for it to appear on your website. I only use your photos and logo for
            your own website, and I won&apos;t show them anywhere else without asking you first.
          </p>

          <h2 className={H2}>Where it&apos;s kept</h2>
          <p>
            Form messages and uploads are collected by Netlify, the company that hosts this website, and forwarded to
            my Shed30 email. Email is provided by Namecheap. Both companies store information on servers outside New
            Zealand, including in the United States, and both are required to keep it secure. Only I can see what you
            send.
          </p>

          <h2 className={H2}>How long it&apos;s kept</h2>
          <p>
            I keep enquiries for as long as we&apos;re talking or working together, and for a reasonable time after
            that in case you get back in touch. If a Site Starter request doesn&apos;t go ahead, I delete your answers
            and photos within 90 days. Early access sign-ups are kept until the Design Studio opens and you&apos;ve been
            told, or until you ask to be removed. You can ask me to delete your details at any time.
          </p>

          <h2 className={H2}>Your rights</h2>
          <p>
            You can ask to see the personal information I hold about you, and ask me to correct or delete it. Email{" "}
            <a href="mailto:cheryl@shed30.com">cheryl@shed30.com</a> and I&apos;ll respond within 20 working days.
          </p>
          <p>
            If you&apos;re not happy with how I&apos;ve handled your information, please tell me first so I can put it
            right. You can also contact the{" "}
            <a href="https://www.privacy.org.nz" rel="noopener" target="_blank">
              Office of the Privacy Commissioner<span className="sr-only"> (opens in a new tab)</span>
            </a>
            .
          </p>

          <h2 className={H2}>Links to other sites</h2>
          <p>
            Some links go to other websites, such as courses on learn.cbils.dev and LinkedIn. Those sites have their
            own privacy policies.
          </p>

          <p className="mt-8 mb-0">
            <a href="/" className="font-display font-bold">
              ← Back to Shed30
            </a>
          </p>
        </article>
      </main>
      <SiteFooter />
    </div>
  );
}
