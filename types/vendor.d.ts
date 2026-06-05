declare module "framer-motion" {
  import type { ComponentType, HTMLAttributes, ReactNode } from "react";

  export type Variants = Record<string, Record<string, unknown>>;

  type MotionProps = HTMLAttributes<HTMLElement> & {
    variants?: Variants;
    initial?: string | Record<string, unknown>;
    animate?: string | Record<string, unknown>;
    exit?: string | Record<string, unknown>;
    whileInView?: string | Record<string, unknown>;
    whileHover?: Record<string, unknown>;
    viewport?: Record<string, unknown>;
    transition?: Record<string, unknown>;
    children?: ReactNode;
  };

  export const motion: {
    div: ComponentType<MotionProps>;
    h1: ComponentType<MotionProps>;
    span: ComponentType<MotionProps>;
    p: ComponentType<MotionProps>;
  };

  export const AnimatePresence: ComponentType<{
    children?: ReactNode;
    mode?: "sync" | "popLayout" | "wait";
  }>;
}

declare module "@react-three/drei" {
  import type { ComponentType, ReactNode } from "react";

  export const Float: ComponentType<{
    children?: ReactNode;
    speed?: number;
    rotationIntensity?: number;
    floatIntensity?: number;
  }>;
}

declare module "@hookform/resolvers/zod" {
  import type { Resolver } from "react-hook-form";
  import type { z } from "zod";

  export function zodResolver<TSchema extends z.ZodTypeAny>(schema: TSchema): Resolver<z.infer<TSchema>>;
}
