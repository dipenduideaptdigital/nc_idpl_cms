import React, { useState } from 'react';
import { Image as ImageIcon, X, FolderOpen } from 'lucide-react';
import { resolveAssetUrl } from '../../utils/assetResolver';
import MediaPickerModal from './MediaPickerModal';

const ImageField = ({
  value,
  onChange,
  variant = 'default',
  recommendedSize
}) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [loadedSize, setLoadedSize] = useState(null);
  const isLogoPreview = variant === 'logo';
  const isGalleryPreview = variant === 'gallery';

  const handleSelectMedia = (url) => {
    onChange(url);
  };

  const handleRemove = (e) => {
    e.stopPropagation();
    onChange('');
  };

  const displayUrl = resolveAssetUrl(value);

  const actualSize =
    value && loadedSize?.src === displayUrl
      ? loadedSize
      : null;

  const isRatioMatching = recommendedSize && actualSize
    ? actualSize.width * recommendedSize.height ===
      actualSize.height * recommendedSize.width
    : null;

  return (
    <div className="w-full">
      {recommendedSize && (
        <div className="mb-3 space-y-1 text-xs">
          <p className="font-semibold text-blue-600 dark:text-blue-400">
            Recommended: {recommendedSize.width} × {recommendedSize.height} px
          </p>

          <p className="text-zinc-500 dark:text-zinc-400">
            Upload an image with this aspect ratio for the best fit.
          </p>
        </div>
      )}

      {value ? (
        <div
          className={`relative group w-full ${
            recommendedSize
              ? 'rounded-md bg-zinc-100 dark:bg-zinc-800 overflow-hidden border border-zinc-200 dark:border-zinc-700'
              : isLogoPreview
                ? 'h-44 flex items-center justify-center'
                : `${isGalleryPreview ? 'aspect-square rounded-none' : 'h-40 rounded-xl'} bg-zinc-100 dark:bg-zinc-800 overflow-hidden border border-zinc-200 dark:border-zinc-700 transition-colors duration-300`
          }`}
          style={recommendedSize ? {
            aspectRatio: `${recommendedSize.width} / ${recommendedSize.height}`
          } : undefined}
        >
          <img
            src={displayUrl}
            alt="Selected Preview"
            onLoad={(event) => {
              if (!recommendedSize) return;

              const { naturalWidth, naturalHeight } =
                event.currentTarget;

              setLoadedSize({
                src: displayUrl,
                width: naturalWidth,
                height: naturalHeight
              });
            }}
            onError={() => {
              if (recommendedSize) setLoadedSize(null);
            }}
            className={
              recommendedSize
                ? 'absolute inset-0 w-full h-full object-contain'
                : isLogoPreview
                  ? 'h-full w-full object-contain scale-125'
                  : 'w-full h-full object-cover'
            }
          />

          <div className="absolute inset-0 bg-black/50 dark:bg-black/70 opacity-0 group-hover:opacity-100 group-focus-within:opacity-100 transition-opacity flex flex-col items-center justify-center gap-3 backdrop-blur-[2px]">
            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="px-4 py-2 bg-white dark:bg-zinc-100 text-zinc-900 text-xs font-bold rounded-lg hover:bg-zinc-100 dark:hover:bg-white shadow-sm flex items-center gap-2 transition-transform hover:scale-105"
            >
              <FolderOpen className="w-4 h-4" /> Change Image
            </button>
            <button
              type="button"
              onClick={handleRemove}
              className="px-4 py-2 bg-red-600 dark:bg-red-500 text-white text-xs font-bold rounded-lg hover:bg-red-700 dark:hover:bg-red-600 shadow-sm flex items-center gap-2 transition-transform hover:scale-105"
            >
              <X className="w-4 h-4" /> Remove
            </button>
          </div>
        </div>
      ) : (
        <div
          onClick={() => setIsModalOpen(true)}
          className="w-full h-40 border-2 border-dashed border-zinc-300 dark:border-zinc-700 hover:border-blue-500 dark:hover:border-blue-500 bg-zinc-50 dark:bg-zinc-950 hover:bg-blue-50/50 dark:hover:bg-blue-500/10 rounded-xl flex flex-col items-center justify-center cursor-pointer transition-colors group"
        >
          <div className="w-12 h-12 bg-white dark:bg-zinc-800 rounded-full flex items-center justify-center shadow-sm dark:shadow-none mb-3 group-hover:scale-110 transition-transform">
            <ImageIcon className="w-6 h-6 text-zinc-400 dark:text-zinc-500 group-hover:text-blue-500 dark:group-hover:text-blue-400" />
          </div>
          <span className="text-sm font-semibold text-zinc-600 dark:text-zinc-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
            Browse Media Library
          </span>
          <span className="text-xs text-zinc-400 dark:text-zinc-500 mt-1">
            Click to select or upload an image
          </span>
        </div>
      )}
      {recommendedSize && actualSize && (
        <div className="mt-2 space-y-1 text-xs">
          <p className="text-zinc-500 dark:text-zinc-400">
            Current image: {actualSize.width} × {actualSize.height} px
          </p>

          {isRatioMatching ? (
            <p className="font-medium text-emerald-600 dark:text-emerald-400">
              Correct aspect ratio
            </p>
          ) : (
            <p className="font-medium text-amber-600 dark:text-amber-400">
              Incorrect aspect ratio. Empty space may appear in the gallery.
            </p>
          )}
        </div>
      )}

      <MediaPickerModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSelect={handleSelectMedia}
      />
    </div>
  );
};

export default ImageField;
