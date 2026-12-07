interface EmbeddedLabFrameProps {
  src: string;
  title: string;
}

export function EmbeddedLabFrame({ src, title }: EmbeddedLabFrameProps) {
  return (
    <iframe
      src={src}
      title={title}
      className="embedded-lab-frame"
      loading="eager"
    />
  );
}
