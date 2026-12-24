export const WORKSHOP_GALLERY_SIZES = [
  { width: 1240, height: 855 },
  { width: 1565, height: 930 },
  { width: 1220, height: 1060 },
  { width: 1260, height: 840 },
  { width: 1240, height: 915 },
];

export const getWorkshopGalleryAspectRatio = (index) => {
  const { width, height } = WORKSHOP_GALLERY_SIZES[index];

  return `${width} / ${height}`;
};