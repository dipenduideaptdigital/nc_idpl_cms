import React, { memo } from 'react';
import { safeHtml } from '../../utils/safeHtml';
import Reveal from '../../animations/Reveal';
import { resolveAssetUrl } from '../../utils/assetResolver';

const BlockRendererNode = memo(({ block, animateText }) => {
  const { type, data } = block;

  switch (type) {
    case 'image':
      return (
        <figure className="my-10 w-full rounded-none overflow-hidden shadow-sm">
          <img
            src={resolveAssetUrl(data?.url)}
            alt={data?.caption || "Blog Image"}
            className="w-full h-auto object-cover"
          />
          {data?.caption && (
            <figcaption className="text-center text-sm text-zinc-500 italic mt-3">
              {data.caption}
            </figcaption>
          )}
        </figure>
      );
    case 'video':
      const isVimeo = data?.platform === 'vimeo';
      const embedUrl = isVimeo
        ? `https://player.vimeo.com/video/${data?.videoId}`
        : `https://www.youtube.com/embed/${data?.videoId}`;

      return (
        <div className="my-10 w-full aspect-video rounded-none overflow-hidden shadow-lg border border-zinc-100">
          <iframe
            src={embedUrl}
            title="Video Player"
            className="w-full h-full"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        </div>
      );
    case 'gallery':
      const imagesArray = data?.images || [];
      if (imagesArray.length === 0) return null;

      return (
        <div className="my-10 grid grid-cols-1 sm:grid-cols-2 gap-4">
          {imagesArray.map((imgUrl, idx) => (
            <div key={idx} className="w-full h-[250px] rounded-none overflow-hidden shadow-sm border border-zinc-100">
              <img src={resolveAssetUrl(imgUrl)} alt="Gallery Item" className="w-full h-full object-cover transition-transform duration-500 hover:scale-105" />
            </div>
          ))}
        </div>
      );
    case 'heading':
    case 'paragraph':
    case 'richText':
      return (
        <Reveal enabled={animateText} direction="right" duration={0.4} amount="some"
          className="blog-rich-text prose prose-zinc max-w-none mb-6 text-left"
          dangerouslySetInnerHTML={{
            __html: safeHtml(data?.content || data?.text || '')
          }}
        />
      );
    case 'quote':
      return (
        <div className="bg-[#F4F9F0] rounded-3xl p-8 md:p-12 relative mt-8 mb-8 overflow-hidden flex flex-col items-center justify-center text-center min-h-[200px]">
          <div className="absolute top-2 opacity-20 left-1/2 -translate-x-1/2 font-serif text-[150px] leading-none text-[#6CA844] select-none pointer-events-none">
            &ldquo;
          </div>
          <Reveal enabled={animateText} direction="right" duration={0.4} amount="some" className="relative z-10 pt-4">
            <div
              className="text-lg md:text-2xl font-bold text-zinc-900 leading-snug mb-4 max-w-2xl mx-auto italic prose prose-lg prose-zinc max-w-none prose-p:my-0"
              dangerouslySetInnerHTML={{ __html: safeHtml(data?.text || data?.content || '') }}
            />
          </Reveal>
        </div>
      );
    case 'divider':
      return <div className="w-full h-px bg-zinc-200 my-10 border-0" />;
    default:
      return null;
  }
});

const BlogBlockParser = ({ contentPayload, animateText = false }) => {
  const structuralBlocksArray = contentPayload?.blocks || [];

  if (structuralBlocksArray.length === 0) {
    return <p className="italic text-zinc-400 text-left my-8">No content provided for this publication.</p>;
  }

  return (
    <div className="w-full font-kanit">
      {structuralBlocksArray.map((block, idx) => (
        <BlockRendererNode key={block.id || idx} block={block} animateText={animateText} />
      ))}
    </div>
  );
};

export default BlogBlockParser;
