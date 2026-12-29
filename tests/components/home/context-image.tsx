import Image from "next/image";

type ContextImageProps = {
  src: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
  className?: string;
};

export function ContextImage({ src, alt, width, height, sizes, priority = false, className }: ContextImageProps) {
  return (
    <figure className={["context-image", className].filter(Boolean).join(" ")}>
      <div className="context-image-frame">
        <Image
          src={src}
          alt={alt}
          width={width}
          height={height}
          sizes={sizes}
          priority={priority}
          className="context-image-media"
        />
      </div>
      <figcaption>Imagen ilustrativa generada con IA</figcaption>
    </figure>
  );
}
