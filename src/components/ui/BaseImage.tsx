import { tv, type VariantProps } from "tailwind-variants";
import Image from "next/image";

// [1]=スタイル定義
const styleVariants = tv({
  slots: {
    base: "relative w-full overflow-hidden",
    img:  "w-full h-full",
  },

  variants: {
    shape: {
      video:  { base: "aspect-video" },
      square: { base: "aspect-square" },
      circle: { base: "aspect-square rounded-full" },
      photo:  { base: "aspect-[4/3]" },
    },
    fit: {
      cover:   { img: "object-cover" },
      contain: { img: "object-contain" },
      fill:    { img: "object-fill" },
    },
    filter: {
      none:         { img: "" },
      opacity:      { img: "opacity-15" },
      gray:         { img: "grayscale" },
      opacity_gray: { img: "grayscale opacity-15" },
    },
  },

  defaultVariants: {
    shape: "video",
    fit: "cover",
    filter: "none",
  },
});

// [2]=型定義
type BaseImageProps =
  React.ComponentPropsWithoutRef<"div"> &
  VariantProps<typeof styleVariants> & {
    src: string;
    alt?: string;
    sizes?: string;
  };

// [3]=コンポーネント
export function BaseImage({
  src,
  alt = "",
  sizes = "100vw",
  shape,
  fit,
  filter,
  className,
  ...props
}: BaseImageProps) {
  const styles = styleVariants({ shape, fit, filter });

  return (
    <div className={styles.base({ className })} {...props}>
      <Image
        src={src}
        alt={alt}
        fill
        sizes={sizes}
        className={styles.img()}
      />
    </div>
  );
}