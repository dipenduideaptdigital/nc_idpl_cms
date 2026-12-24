import aqua1 from '../../assets/nc_home/aqua1.png';
import aqua2 from '../../assets/nc_home/aqua2.png';
import gallery1 from '../../assets/nc_home/gallery1.png';
import gallery2 from '../../assets/nc_home/gallery2.png';
import gallery3 from '../../assets/nc_home/gallery3.png';
import { resolveAssetUrl } from '../../utils/assetResolver';

const DEFAULT_IMAGES = [aqua1, aqua2, gallery1, gallery2, gallery3];

const resolveImg = (image) => {
  const src = typeof image === 'object' ? image?.src : image;
  if (typeof src !== 'string' || !src.trim()) return null;
  if (/^(data:|blob:|\/assets\/|\/src\/|\/@fs\/)/.test(src)) return src;
  return resolveAssetUrl(src, aqua1);
};

const NcProjectStackFrames = ({ images, project }) => {
  const rawImages = Array.isArray(project?.galleryImages) && project.galleryImages.length > 0
    ? project.galleryImages
    : images;
  const resolvedImages = Array.isArray(rawImages) ? rawImages.map(resolveImg).filter(Boolean) : [];
  const imageList = resolvedImages.length > 0 ? resolvedImages : DEFAULT_IMAGES;

  return (
    <section
      aria-label={`${project?.title || 'Project'} gallery`}
      className="w-full bg-white text-zinc-900 pt-2 pb-10 sm:pt-4 sm:pb-14 md:pb-16 px-6 sm:px-8 md:px-12 lg:px-16 font-kanit"
    >
      <div
        className={`w-full mx-auto grid grid-cols-1 items-start gap-4 sm:gap-5 ${
          imageList.length === 1
            ? 'max-w-2xl'
            : 'max-w-5xl md:grid-cols-[3fr_2fr]'
        }`}
      >
        {imageList.map((src, index) => (
          <figure
            key={`${src}-${index}`}
            className={`m-0 min-w-0 flex justify-center ${
              imageList.length > 1
                ? index % 2 === 0
                  ? 'md:justify-end'
                  : 'md:justify-start'
                : ''
            }`}
          >
            <img
              src={src}
              alt={`${project?.title || 'Project'} — gallery image ${index + 1} of ${imageList.length}`}
              loading={index === 0 ? 'eager' : 'lazy'}
              decoding="async"
              className="block w-auto h-auto max-w-full max-h-[320px] sm:max-h-[420px] object-contain object-center"
            />
          </figure>
        ))}
      </div>
    </section>
  );
};

export default NcProjectStackFrames;
