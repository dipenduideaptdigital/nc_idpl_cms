import React, { useId } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Plus
} from 'lucide-react';

import { resolveAssetUrl } from '../../utils/assetResolver';
import SiteBreadcrumb from '../shared/SiteBreadcrumb';


export const CAREER_PAGE_DEFAULTS = {
  isVisible: true,

  heading: 'Grow with nature.',

  intro:
    'Explore a career at NatureCube and help create living art that brings people closer to nature.',

  heroImage: '',
  heroImageAlt: '',

  cultureHeading: 'Work rooted in nature',

  cultureIntro:
    'Discover opportunities where design, craftsmanship and a curiosity for living ecosystems come together.',

  values: [
    {
      title: 'Create with care',
      description:
        'Bring thought and attention to the spaces we shape.'
    },
    {
      title: 'Learn from nature',
      description:
        'Stay curious about plants, aquatic life and the world around us.'
    },
    {
      title: 'Build together',
      description:
        'Combine ideas, creativity and practical skills.'
    }
  ],

  jobsHeading: 'Open positions',

  jobsIntro:
    'Explore our current opportunities and find the right fit for your interests and skills.',

  jobs: [],

  applicationEmail: '',
  generalApplications: 'disabled',

  processHeading: 'How to apply',

  steps: [
    {
      title: 'Find your role',
      description:
        'Review the role description and requirements.'
    },
    {
      title: 'Prepare your CV',
      description:
        'Update your resume and include relevant work or portfolio details.'
    },
    {
      title: 'Send your application',
      description:
        'Use the application link and attach your CV before sending the email.'
    }
  ],

  faqHeading: 'Application questions',

  faqs: [
    {
      question: 'How do I send my resume?',
      answer:
        'When applications are available, open a role and use its Apply button. Attach your CV before sending your email.'
    },
    {
      question: 'Where can I find open positions?',
      answer:
        'The Open positions section lists the roles currently available.'
    }
  ],

  generalHeading: 'Interested in working with us?',

  generalDescription:
    'Tell us about your interests and share your resume.'
};


// Resolve media library image URLs

const imageUrl = (value) => {
  const path =
    typeof value === 'string' ? value.trim() : '';

  if (/^https?:\/\//i.test(path)) {
    return path;
  }

  return /^\/(?!\/)/.test(path)
    ? resolveAssetUrl(path)
    : '';
};


const list = (value) =>
  Array.isArray(value)
    ? value.filter(Boolean)
    : [];


// Generate safe job-specific email links

const getMailto = (email, subject) => {
  const address =
    typeof email === 'string' ? email.trim() : '';

  if (
    !/^[^\s@?&#,;]+@[^\s@?&#,;]+\.[^\s@?&#,;]+$/.test(address)
  ) {
    return '';
  }

  return `mailto:${encodeURIComponent(address)
    .replace(/%40/g, '@')}?subject=${encodeURIComponent(
    subject.replace(/[\r\n]/g, ' ')
  )}`;
};


// Responsibilities and qualifications list

const Lines = ({ title, value }) => {
  const items =
    typeof value === 'string'
      ? value
          .split(/\r?\n/)
          .map(line => line.trim())
          .filter(Boolean)
      : [];

  if (!items.length) return null;

  return (
    <div>
      <h3 className="font-semibold text-[#06232B] mb-3">
        {title}
      </h3>

      <ul className="list-disc pl-5 space-y-2 text-zinc-600">
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
    </div>
  );
};


// Application button

const ApplyLink = ({
  href,
  isEditor,
  children
}) => href ? (
  <a
    href={isEditor ? undefined : href}
    aria-disabled={isEditor || undefined}
    className="inline-flex items-center justify-center gap-2 bg-[#527B32] hover:bg-[#416426] text-white px-5 py-3 text-sm font-semibold rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#527B32]"
  >
    {children}

    <ArrowUpRight
      className="w-4 h-4"
      aria-hidden="true"
    />
  </a>
) : (
  <p className="text-sm text-zinc-500">
    {isEditor
      ? 'Configure the application email in Puck.'
      : 'Applications are currently unavailable.'}
  </p>
);


// Main Career Page

const CareerPage = ({
  data,
  isEditor = false
}) => {
  const content = {
    ...CAREER_PAGE_DEFAULTS,
    ...(data || {})
  };

  const openingsId =
    `career-openings-${useId().replace(/:/g, '')}`;

  const heroImage = imageUrl(content.heroImage);

  const jobs = list(content.jobs).filter(
    job =>
      isEditor ||
      (
        job.status === 'open' &&
        typeof job.title === 'string' &&
        job.title.trim()
      )
  );

  const values = list(content.values).filter(
    item => item.title?.trim()
  );

  const steps = list(content.steps).filter(
    item => item.title?.trim()
  );

  const faqs = list(content.faqs).filter(
    item =>
      item.question?.trim() &&
      item.answer?.trim()
  );

  const generalHref = getMailto(
    content.applicationEmail,
    'Career enquiry — NatureCube'
  );


  return (
    <div className="w-full bg-white text-zinc-900 font-kanit">

      {/* Career Hero */}

      <section
    className={`bg-[#06232B] text-white ${
        !isEditor ? '-mt-4 sm:-mt-3' : ''
    }`}
    >

        <div
          className={`max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14 md:py-20 grid gap-10 items-center ${
            heroImage
              ? 'md:grid-cols-[1fr_1fr]'
              : ''
          }`}
        >

          <div>

            <p className="text-sm font-medium uppercase tracking-[0.15em] text-[#A6CB81] mb-5">
              Careers at NatureCube
            </p>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.12] whitespace-pre-line">
              {content.heading}
            </h1>

            <p className="max-w-xl text-base sm:text-lg leading-relaxed text-white/80 mt-6 whitespace-pre-line">
              {content.intro}
            </p>

            <a
              href={
                isEditor
                  ? undefined
                  : `#${openingsId}`
              }
              aria-disabled={isEditor || undefined}
              className="inline-flex items-center gap-2 mt-8 px-5 py-3 bg-[#7BA641] hover:bg-[#6CA844] text-[#06232B] font-semibold rounded-md transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              Explore open positions

              <ArrowDown
                className="w-4 h-4"
                aria-hidden="true"
              />
            </a>

          </div>

          {heroImage && (
            <img
              src={heroImage}
              alt={content.heroImageAlt || ''}
              className="block w-full aspect-[4/3] object-cover"
              decoding="async"
            />
          )}

        </div>

      </section>

    {!isEditor && (
    <SiteBreadcrumb currentTitle="Career" />
    )}

    {/* Company Culture */}

      <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14 md:py-16 grid md:grid-cols-[2fr_3fr] gap-8">

        <div>

          <h2 className="text-3xl md:text-4xl font-semibold text-[#06232B] tracking-tight">
            {content.cultureHeading}
          </h2>

          <p className="text-zinc-600 mt-4 leading-relaxed whitespace-pre-line">
            {content.cultureIntro}
          </p>

        </div>

        <div className="divide-y divide-zinc-200 border-y border-zinc-200">

          {values.map((item, index) => (
            <article
              key={index}
              className="py-5 first:pt-4"
            >

              <h3 className="text-lg font-semibold text-[#06232B]">
                {item.title}
              </h3>

              <p className="text-zinc-600 mt-1 whitespace-pre-line">
                {item.description}
              </p>

            </article>
          ))}

        </div>

      </section>


      {/* Dynamic Job Openings */}

      <section
        id={openingsId}
        className="bg-[#FAFAF7] scroll-mt-28 border-y border-zinc-200"
      >

        <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14 md:py-16">

          <h2 className="text-3xl md:text-4xl font-semibold text-[#06232B] tracking-tight">
            {content.jobsHeading}
          </h2>

          <p className="max-w-2xl mt-3 mb-8 text-zinc-600 whitespace-pre-line">
            {content.jobsIntro}
          </p>

          {jobs.length === 0 ? (

            <div className="border border-zinc-200 bg-white p-6">

              <p className="font-semibold text-[#06232B]">
                No open positions at the moment.
              </p>

              <p className="text-sm text-zinc-600 mt-2">
                {isEditor
                  ? 'Add a role in the Jobs field and mark it Open.'
                  : 'Please check back for future opportunities.'}
              </p>

            </div>

          ) : (

            <div className="divide-y divide-zinc-200 border border-zinc-200 bg-white">

              {jobs.map((job, index) => {

                const title =
                  job.title?.trim() || 'Untitled role';

                const metadata = [
                  job.department,
                  job.location,
                  job.employmentType,
                  job.experience
                ].filter(Boolean);

                const applyHref = getMailto(
                  content.applicationEmail,
                  `Application — ${title}`
                );

                return (
                  <details
                    key={index}
                    className="group"
                  >

                    <summary className="list-none flex items-center justify-between gap-5 px-5 sm:px-6 py-5 cursor-pointer hover:bg-[#F6F9F2] transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#527B32] [&::-webkit-details-marker]:hidden">

                      <div className="min-w-0">

                        <h3 className="text-xl font-semibold text-[#06232B] break-words">

                          {title}

                          {isEditor && job.status !== 'open'
                            ? ' (Draft)'
                            : ''}

                        </h3>

                        {metadata.length > 0 && (
                          <p className="text-sm text-zinc-500 mt-1 break-words">
                            {metadata.join(' · ')}
                          </p>
                        )}

                      </div>

                      <Plus
                        className="w-5 h-5 shrink-0 text-[#527B32] group-open:rotate-45 transition-transform"
                        aria-hidden="true"
                      />

                    </summary>


                    <div className="px-5 sm:px-6 pb-6 pt-2 space-y-6 text-sm sm:text-base leading-relaxed">

                      {job.summary && (
                        <p className="text-zinc-600 whitespace-pre-line break-words">
                          {job.summary}
                        </p>
                      )}

                      <Lines
                        title="Responsibilities"
                        value={job.responsibilities}
                      />

                      <Lines
                        title="Qualifications & requirements"
                        value={job.qualifications}
                      />

                      <ApplyLink
                        href={applyHref}
                        isEditor={isEditor}
                      >
                        Apply for this role
                      </ApplyLink>

                      {applyHref && (
                        <p className="text-sm text-zinc-500">
                          Attach your CV before sending the email.
                        </p>
                      )}

                    </div>

                  </details>
                );
              })}

            </div>

          )}

        </div>

      </section>


      {/* Application Process */}

      {steps.length > 0 && (

        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-14 md:py-16">

          <h2 className="text-3xl md:text-4xl font-semibold text-[#06232B] tracking-tight mb-8">
            {content.processHeading}
          </h2>

          <ol className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {steps.map((step, index) => (

              <li
                key={index}
                className="border-t border-[#7BA641] pt-5"
              >

                <h3 className="text-lg font-semibold text-[#06232B]">

                  <span className="text-[#527B32] mr-2 tabular-nums">
                    {String(index + 1).padStart(2, '0')}.
                  </span>

                  {step.title}

                </h3>

                <p className="text-zinc-600 mt-2 whitespace-pre-line">
                  {step.description}
                </p>

              </li>

            ))}

          </ol>

        </section>

      )}


      {/* Career FAQs */}

      {faqs.length > 0 && (

        <section className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-10 grid md:grid-cols-[2fr_3fr] gap-8">

          <h2 className="text-3xl md:text-4xl font-semibold text-[#06232B] tracking-tight">
            {content.faqHeading}
          </h2>

          <div className="border-y border-zinc-200 divide-y divide-zinc-200">

            {faqs.map((faq, index) => (

              <details
                key={index}
                className="group py-4"
              >

                <summary className="list-none flex justify-between items-center gap-4 cursor-pointer font-medium text-[#06232B] focus-visible:outline-2 focus-visible:outline-[#527B32] [&::-webkit-details-marker]:hidden">

                  {faq.question}

                  <Plus
                    className="w-4 h-4 shrink-0 text-[#527B32] group-open:rotate-45 transition-transform"
                    aria-hidden="true"
                  />

                </summary>

                <p className="mt-3 text-zinc-600 whitespace-pre-line break-words">
                  {faq.answer}
                </p>

              </details>

            ))}

          </div>

        </section>

      )}


      {/* General Applications CTA */}

      {content.generalApplications === 'enabled' &&
        (generalHref || isEditor) && (

        <section className="bg-[#F6F9F2] border-t border-zinc-200">

          <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16 py-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">

            <div>

              <h2 className="text-2xl md:text-3xl font-semibold text-[#06232B]">
                {content.generalHeading}
              </h2>

              <p className="text-zinc-600 mt-2 whitespace-pre-line">
                {content.generalDescription}
              </p>

            </div>

            <div className="shrink-0">

              <ApplyLink
                href={generalHref}
                isEditor={isEditor}
              >
                Send your CV
              </ApplyLink>

            </div>

          </div>

        </section>

      )}

    </div>
  );
};

export default CareerPage;