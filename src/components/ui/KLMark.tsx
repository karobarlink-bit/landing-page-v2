import Image from 'next/image';
import logoImage from '../../../public/logo.png';

interface KLMarkProps {
  size?: number; // rendered height in px
  className?: string;
}

export default function KLMark({ size = 34, className = '' }: KLMarkProps) {
  const width = Math.round((logoImage.width / logoImage.height) * size);

  return (
    <Image
      src={logoImage}
      alt="KarobarLink"
      width={width}
      height={size}
      className={`kl-logo-mark ${className}`.trim()}
      priority
    />
  );
}
