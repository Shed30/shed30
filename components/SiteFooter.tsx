export const LINKEDIN = "https://www.linkedin.com/in/cheryl-tyler/";

export default function SiteFooter() {
  return (
    <footer className="mx-auto flex max-w-[1200px] flex-wrap items-center justify-between gap-x-6 gap-y-4 border-t border-[#D6D1C3] px-4 pt-7 pb-9 text-[15px] text-muted md:px-8">
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
        <img src="/images/shed30-logo.svg" alt="Shed30" width={110} height={32} className="h-8 w-auto" loading="lazy" />
        <span className="font-hand text-[23px] text-ink">Made to order. Yours to own.</span>
      </div>
      <ul className="m-0 flex list-none flex-wrap items-center gap-x-5 gap-y-2 p-0 font-semibold">
        <li>
          <a href="/examples">Sample websites</a>
        </li>
        <li>
          <a href="/site-starter">Site Starter</a>
        </li>
        <li>
          <a href="mailto:cheryl@shed30.com">cheryl@shed30.com</a>
        </li>
        <li>
          <a href={LINKEDIN} rel="me noopener" target="_blank">
            LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        </li>
        <li>
          <a href="/privacy">Privacy</a>
        </li>
      </ul>
      <span>© 2026 Shed30 · Aotearoa New Zealand</span>
    </footer>
  );
}
