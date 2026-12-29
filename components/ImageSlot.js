/**
 * A photo block that shows a background image from /public/images.
 * If the file is not there yet, the charcoal/gold fallback still looks finished.
 */
export default function ImageSlot({ src, alt, className = '' }) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden bg-gradient-to-br from-charcoal via-[#1f2937] to-[#3a2a0f] bg-cover bg-center ${className}`}
      style={{ backgroundImage: `url(${src})` }}
    />
  );
}
