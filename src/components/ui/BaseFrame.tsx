import { tv, type VariantProps } from "tailwind-variants";

// [1] スタイル定義
const styleVariants = tv({
  base: "min-w-0 rounded-lg border border-border",
  variants: {
    color: {
      primary:   "bg-primary text-text-primary",
      secondary: "bg-secondary text-text",
      surface:   "bg-surface text-text",
      accent:    "bg-accent text-text-accent",
      none:      "bg-transparent",
    },
  },
  defaultVariants: {
    color: "surface",
  },
});

// [2] 型定義
type BaseFrameProps =
  Omit<React.ComponentPropsWithoutRef<"div">, "color"> &
  VariantProps<typeof styleVariants>;

// [3] コンポーネント
export function BaseFrame({
  color, className, children, ...props
}: BaseFrameProps) {
  return (
    <div className={styleVariants({ color, className })} {...props}>
      {children}
    </div>
  );
}