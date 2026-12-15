import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import NatureNavbar from '../components/nature_homepage/NatureNavbar';
import SEOHead from '../components/shared/SEOHead';
import SiteBreadcrumb from '../components/shared/SiteBreadcrumb';
import aquascape from '../assets/shop/aquascape.png';

export default function ShopComingSoon() {
  return (
    <div
      className="flex min-h-[100svh] flex-col bg-[#f6faef] pt-[100px] font-kanit text-[#363636] [&>header]:!border-[#6CA844] [&>header]:!bg-[#f6faef] [&>header]:!shadow-none min-[901px]:h-[100svh] min-[901px]:min-h-0 min-[901px]:overflow-hidden max-[480px]:pt-[88px]"
      data-nav-theme="light"
    >
      <SEOHead data={{
        title: 'Shop — Coming Soon',
        metaDescription: 'Good things take root. The NatureCube online store is growing. Living art for your space is on its way.',
      }} />
      <NatureNavbar solidBackground />
      <SiteBreadcrumb />

      <main
        className="mx-auto grid min-h-0 w-full max-w-[1536px] flex-1 grid-cols-[minmax(0,1fr)_minmax(0,1.08fr)] items-center gap-2 px-[clamp(24px,4vw,64px)] py-[clamp(16px,2vw,32px)] min-[901px]:overflow-hidden max-[900px]:grid-cols-1 max-[900px]:gap-9 max-[900px]:pt-11 max-[480px]:gap-8 max-[480px]:px-5 max-[480px]:py-8"
        aria-labelledby="shop-heading"
      >
        <div className="relative z-10 max-w-[520px] max-[900px]:mx-auto max-[900px]:text-center">
          <p className="mb-4 text-xs font-medium uppercase tracking-[0.16em] text-[#527C36]">
            Store / Coming soon
          </p>
          <h1 id="shop-heading" className="m-0 font-kanit text-[clamp(38px,4vw,64px)] font-medium leading-[1.12] tracking-[-0.025em] text-[#06232B]">
            Good things
            <span className="block font-normal text-[#6CA844]">Grow Slowly.</span>
          </h1>
          <p className="mt-5 max-w-[340px] text-base font-light leading-relaxed text-[#657168] max-[900px]:mx-auto">
            Our online store is on its way. Bring a little more nature into your space, soon.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm max-[900px]:justify-center">
            <Link
              to="/"
              state={{ scrollToTop: true }}
              className="inline-flex items-center justify-center gap-3 rounded-sm bg-[#06232B] px-5 py-3 font-medium text-white transition-colors duration-200 hover:bg-[#0b3843] focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#6CA844]"
            >
              Explore NatureCube <ArrowRight size={18} aria-hidden="true" />
            </Link>
            <Link to="/contact" className="py-2.5 font-medium underline decoration-[#6CA844] decoration-[1px] underline-offset-[7px] hover:text-[#6CA844] focus-visible:outline-2 focus-visible:outline-offset-6 focus-visible:outline-[#6CA844]">Get in touch</Link>
          </div>
        </div>

        <figure className="m-0 min-[901px]:flex min-[901px]:h-full min-[901px]:items-center min-[901px]:justify-center max-[900px]:mx-auto max-[900px]:w-full max-[900px]:max-w-[560px]">
          <img
            src={aquascape}
            alt="A lush glass aquascape with ferns, moss, driftwood and small fish on a limestone plinth"
            width="1254"
            height="1254"
            fetchPriority="high"
            className="block h-auto w-full mix-blend-multiply min-[901px]:max-h-[calc(100svh-300px)] min-[901px]:w-auto min-[901px]:max-w-full min-[901px]:object-contain"
          />
        </figure>
      </main>

      <footer className="flex shrink-0 flex-wrap items-center justify-between gap-5 border-t border-[#6CA844] px-[clamp(24px,4vw,64px)] py-6 text-xs font-medium tracking-[0.16em] text-[#363636] max-[900px]:justify-center max-[900px]:text-center max-[480px]:text-[10px] max-[480px]:tracking-[0.12em]">
        <p className="m-0 uppercase">Nature, closer than ever.</p>
        <ul className="m-0 flex flex-wrap gap-4 p-0 [&>li+li]:before:mr-4 [&>li+li]:before:text-[#6CA844] [&>li+li]:before:content-['/'] max-[480px]:gap-2.5 max-[480px]:[&>li+li]:before:mr-2.5" aria-label="Living art collections">
          <li>Aquascapes</li>
          <li>Terrariums</li>
          <li>Living art</li>
        </ul>
      </footer>
    </div>
  );
}
