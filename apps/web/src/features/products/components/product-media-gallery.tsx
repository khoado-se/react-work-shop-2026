type ProductMediaGalleryProps = {
  title: string;
  images: string[];
  activeImage: string;
  onSelectImage: (image: string) => void;
};

export function ProductMediaGallery({
  title,
  images,
  activeImage,
  onSelectImage,
}: ProductMediaGalleryProps) {
  return (
    <div className="grid gap-8 sm:grid-cols-[76px_1fr]">
      <div className="grid grid-cols-4 gap-4 sm:grid-cols-1 sm:gap-8">
        {images.map((image) => {
          const isActive = image === activeImage;
          return (
            <button
              className={
                isActive
                  ? "h-20 w-20 overflow-hidden rounded-[10px] border-2 border-[#b88e2f] bg-[#f9f1e7]"
                  : "h-20 w-20 overflow-hidden rounded-[10px] border border-transparent bg-[#f9f1e7]"
              }
              key={image}
              onClick={() => onSelectImage(image)}
              type="button"
            >
              <img alt="" aria-hidden="true" className="h-full w-full object-cover" src={image} />
            </button>
          );
        })}
      </div>

      <div className="grid min-h-[500px] place-items-center rounded-[10px] bg-[#f9f1e7] p-8">
        <img alt={title} className="max-h-[430px] w-full object-contain" src={activeImage} />
      </div>
    </div>
  );
}
