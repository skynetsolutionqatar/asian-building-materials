/** Prefix a `public/` path with the base path. `next/image` does not do this itself. */
export const asset = (path: string) => `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${path}`;
