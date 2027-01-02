import { cva, type VariantProps } from "class-variance-authority";

const typography = cva([], {
  variants: {
    variant: {
      h1: "font-serif text-2xl font-semibold tracking-tight sm:text-3xl",
      h2: "text-xl font-medium tracking-tight decoration-ring inline-block font-serif",
      paragraph: "text-muted-foreground font-normal block text-base font-sans",
    },
    size: {
      sm: "text-sm",
    },
    font: {
      sans: "font-sans",
      serif: "font-serif",
      heading: "font-heading",
    },
  },
  defaultVariants: {
    variant: "h2",
  },
});

export type ButtonVariants = VariantProps<typeof typography>;

export const typo = typography;
