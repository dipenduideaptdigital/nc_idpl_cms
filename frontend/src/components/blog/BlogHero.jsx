import heroImg from '../../assets/nc_home/trunk.png';
import { normalizeKnowledgePage } from '../../config/knowledgePage';
import { resolveAssetUrl } from '../../utils/assetResolver';

const BlogHero = ({ data, loading = false }) => {
  const { heading, backgroundImage } = normalizeKnowledgePage(data);
  const image = backgroundImage === null ? heroImg : resolveAssetUrl(backgroundImage);
  return (
    <section aria-busy={loading} className="relative w-full h-[55vh] min-h-[320px] sm:h-[70vh] sm:min-h-[440px] md:h-[82vh] md:min-h-[520px] lg:h-[90vh] max-h-[780px] -mt-24 overflow-hidden select-none bg-zinc-950 font-kanit">
      
      {!loading && image && <div className="absolute inset-0 w-full h-full">
        <img
          src={image}
          alt=""
          className="w-full h-full object-cover object-center filter brightness-95 contrast-105"
        />
       
      </div>}

      {!loading && heading.trim() ? <div className="relative z-20 w-full h-full flex items-center justify-center pt-16 sm:pt-20 px-4 sm:px-6 max-w-5xl mx-auto text-center">
        <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-[84px] font-larken-medium font-normal text-white tracking-tight drop-shadow-2xl capitalize leading-tight break-words [overflow-wrap:anywhere]">
          {heading}
        </h1>
      </div> : <h1 className="sr-only">Knowledge</h1>}
    </section>
  );
};

export default BlogHero;
