import React, { useState, useEffect } from 'react';
import { safeLinkUrl } from '../../utils/safeHtml';
import leaveIcon from '../../assets/nc_logo/leave.png';
import bushBg from '../../assets/nc_logo/bush3.png';
import apiClient from '../../api/client';
import DOMPurify from 'dompurify';
import { toFooterDescriptionHtml } from '../../utils/footerDescription';
import { normalizeKnowledgePath } from '../../utils/knowledgeRoutes';

const isFaqLink = (link) => /^faqs?$/i.test(link.label?.trim() || '') || /^[/#]faqs?\/?$/i.test(link.url || '');
const renderFooterLinkLabel = (link) => /^faqs$/i.test(link.label?.trim() || "")
  ? <span className="normal-case">FAQs</span>
  : link.label;

const resolveFooterUrl = (link) => {
  if (isFaqLink(link)) return '/faq';
  if (/^(shop|store)$/i.test(link.label?.trim() || '') || /^[/#](shop|store)\/?$/i.test(link.url || '')) return '/store';
  return normalizeKnowledgePath(link.url);
};

const NatureFooter = ({ stackMobileLinks = false }) => {
  const [footerData, setFooterData] = useState(null);

  useEffect(() => {
    const fetchFooterData = async () => {
      try {
        const res = await apiClient.get('/cms/section/homepage_footer');
        if (res.data?.data?.content) {
          setFooterData(res.data.data.content);
        }
      } catch (error) {
        console.error("Failed to fetch footer data", error);
      }
    };
    fetchFooterData();
  }, []);


  const col1Links = footerData?.links1?.length > 0 ? footerData.links1 : [
    { id: '1', label: 'PHILOSOPHY', url: '/mandala' },
    { id: '2', label: 'OFFERINGS', url: '#offerings' },
    { id: '3', label: 'PROJECTS', url: '/projects' },
    { id: '4', label: 'WHO WE ARE', url: '/about' },
    { id: '5', label: 'KNOWLEDGE', url: '/knowledge' },
    { id: '6', label: 'CONTACT US', url: '/contact' },
  ];

  // Column 2 Links
  const savedCol2Links = footerData?.links2?.length > 0 ? footerData.links2 : [
    { id: '1', label: 'OUR PROJECTS', url: '/projects' },
    { id: '2', label: 'RESOURCES', url: '#resources' },
    { id: '3', label: 'OUR STORY', url: '/about' },
    { id: '4', label: 'CONTACT US', url: '/contact' },
    { id: '5', label: 'FAQs', url: '/faq' },
  ];
  const col2Links = [...col1Links, ...savedCol2Links].some(isFaqLink)
    ? savedCol2Links
    : [...savedCol2Links, { id: 'static-faq', label: 'FAQs', url: '/faq' }];
  const linksTitle1 = footerData?.linksTitle1 && !/^column\s*1$/i.test(footerData.linksTitle1.trim())
    ? footerData.linksTitle1
    : 'EXPLORE';
  const savedLinksTitle2 = footerData?.linksTitle2?.trim();
  const linksTitle2 = savedLinksTitle2 && !/^(column\s*2|faqs?)$/i.test(savedLinksTitle2)
    ? savedLinksTitle2
    : 'SUPPORT CENTER';

  // Dynamic Social Links (Uses the new Drag & Drop array from backend)
  const socialLinks = footerData?.socialLinks?.length > 0 ? footerData.socialLinks : [
    { id: '1', label: 'INSTAGRAM', url: 'https://instagram.com' },
    { id: '2', label: 'FACEBOOK', url: 'https://facebook.com' },
    { id: '3', label: 'YOUTUBE', url: 'https://youtube.com' },
    { id: '4', label: 'LINKEDIN', url: 'https://linkedin.com' }
  ];

  // Texts & Legal Links (Cleaned up generic/interior design fallbacks)
  const description = footerData?.description || "At NatureCube, we bring the beauty and tranquility of nature right into your living spaces through bespoke aquascapes, terrariums, and living art.";
  const copyrightText = footerData?.copyrightText || "© NATURECUBE 2026. ALL RIGHTS RESERVED.";
  const privacyUrl = footerData?.privacyUrl || "/privacy";
  const termsUrl = footerData?.termsUrl || "/terms";

  return (
    <footer className="relative w-full bg-[#06232B] text-white pt-12 sm:pt-16 lg:pt-20 pb-10 px-6 sm:px-12 lg:px-20 overflow-hidden select-none">
      {/* Background Bush Decorative Image */}
      <div className="absolute -bottom-4 -left-[200px] w-[380px] sm:w-[500px] lg:w-[360px]  pointer-events-none z-0 opacity-95">
        <img
          src={bushBg}
          alt=""
          className="w-full h-auto object-contain  filter brightness-70 transform rotate-310"
        />
      </div>

      <div className="max-w-[1440px] mx-auto relative z-10">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start pb-12 sm:pb-16">

          <div className="lg:col-span-4 flex flex-col items-start pr-0 lg:pr-6">
            {/* NatureCube Logo */}
            <a href="/" aria-label="NatureCube home" className="inline-flex flex-col mb-6 group">
              <div className="flex items-center text-white uppercase font-century-gothic tracking-[0.055em]">
                <span className="text-2xl sm:text-3xl font-light">NATURE</span>
                <span className="text-2xl sm:text-3xl font-normal ml-0.5">C</span>
                <img
                  src={leaveIcon}
                  alt=""
                  aria-hidden="true"
                  className="w-5 h-5 sm:w-6 sm:h-6 object-contain inline-block mx-0.5 transition-transform duration-300 ease-out group-hover:rotate-12 group-hover:-translate-y-0.5 motion-reduce:transition-none"
                />
                <span className="text-2xl sm:text-3xl font-normal">BE</span>
                <sup className="relative -top-2 ml-px text-[7px] sm:text-[8px] font-normal leading-none normal-case">™</sup>
              </div>
              <span className="self-end -mt-px mr-2 font-century-gothic text-[7px] sm:text-[8px] tracking-[0.06em] text-white/90 font-normal uppercase leading-none whitespace-nowrap">
                LIVING ART UNDER WATER
              </span>
              {/*
              <img src={natureCubeLogo} alt="NatureCube — Living Art Under Water" className="h-12 sm:h-14 w-auto object-contain" />
              */}
            </a>

            {/* Description */}
            <div
              className="prose prose-invert prose-sm sm:prose-base font-reem font-normal text-sm sm:text-base text-[#E5EEE8] leading-[135%] tracking-[0%] w-full max-w-[400px] min-w-0 break-words overflow-x-auto hide-scrollbar hide-scrollbar [&_p]:mt-0 [&_p]:mb-3 [&_p:last-child]:mb-0 [&_p]:leading-[135%] [&_a]:underline [&_a:hover]:text-[#6CA844]"
              dangerouslySetInnerHTML={{
                __html: DOMPurify.sanitize(
                  toFooterDescriptionHtml(description),
                  { USE_PROFILES: { html: true } }
                )
              }}
            />
          </div>

          <div className="lg:col-span-8 flex flex-col space-y-8 sm:space-y-10">
            {/* Nav Links Grid */}
            <div className={`grid gap-8 sm:gap-12 items-start ${stackMobileLinks ? "grid-cols-1 lg:grid-cols-3" : "grid-cols-2 sm:grid-cols-3"}`}>

              {/* Column 1 */}
              <div className="flex flex-col space-y-3.5 sm:space-y-4">
                <h3 className="mb-1 font-kanit text-sm sm:text-base font-semibold tracking-wider text-white uppercase">{linksTitle1}</h3>
                {col1Links.map((link) => (
                  <a
                    key={link.id}
                    href={safeLinkUrl(resolveFooterUrl(link))}
                    className="font-kanit text-sm sm:text-base font-normal tracking-wider text-zinc-200 hover:text-[#6CA844] transition-colors uppercase"
                  >
                    {renderFooterLinkLabel(link)}
                  </a>
                ))}
                <a
                  href="/store"
                  className="mt-2 self-start font-kanit inline-flex items-center justify-center bg-[#7BA641] hover:bg-[#6b9337] text-white font-medium text-xs tracking-wider px-7 py-2.5 rounded-sm shadow-md transition-all duration-300 hover:shadow-[0_4px_15px_rgba(123,166,65,0.4)] uppercase"
                >
                  STORE
                </a>
              </div>

              {/* Column 2 */}
              <div className="flex flex-col space-y-3.5 sm:space-y-4">
                <h3 className="mb-1 font-kanit text-sm sm:text-base font-semibold tracking-wider text-white uppercase">{linksTitle2}</h3>
                {col2Links.map((link) => (
                  <a
                    key={link.id}
                    href={safeLinkUrl(resolveFooterUrl(link))}
                    className="font-kanit text-sm sm:text-base font-normal tracking-wider text-zinc-200 hover:text-[#6CA844] transition-colors uppercase"
                  >
                    {renderFooterLinkLabel(link)}
                  </a>
                ))}

              </div>

              {/* Column 3 - Social Links */}
              <div className="flex flex-col space-y-3.5 sm:space-y-4">
                {socialLinks.map((link) => (
                  <a
                    key={link.id}
                    href={safeLinkUrl(link.url)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-kanit text-sm sm:text-base font-normal tracking-wider text-zinc-200 hover:text-[#6CA844] transition-colors uppercase"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

            </div>

          </div>

        </div>

        {/* Bottom Legal / Copyright Bar */}
        <div className="border-t-[0.5px] border-zinc-700/70 pt-6 sm:pt-7 grid grid-cols-1 lg:grid-cols-3 items-center gap-5 text-xs sm:text-sm text-zinc-400 font-kanit font-light">
          {/* Left: Copyright */}
          <div className="text-center lg:text-left lg:justify-self-start uppercase">
            {copyrightText}
          </div>

          {/* Center: Design credit */}
          <div className="text-center lg:justify-self-center uppercase tracking-wider">
            DESIGNED &amp; DEVELOPED BY{' '}
            <a
              href="https://ideaptdigital.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-white transition-colors no-underline"
            >
              IDEAPTDIGITAL
            </a>
          </div>

          {/* Right: Legal links */}
          <div className="flex flex-wrap items-center justify-center lg:justify-self-end gap-x-6 sm:gap-x-8 gap-y-2 tracking-wider">
            <a href={safeLinkUrl(privacyUrl, '/privacy')} className="hover:text-white transition-colors uppercase">
              PRIVACY POLICY
            </a>
            <a href={safeLinkUrl(termsUrl, '/terms')} className="hover:text-white transition-colors uppercase">
              TERMS & CONDITIONS
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
};

export default NatureFooter;
