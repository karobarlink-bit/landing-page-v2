'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Link2 } from 'lucide-react';
import { FacebookIcon, LinkedInIcon, WhatsAppIcon, XIcon } from './BrandIcons';

export interface ShareLabels {
  shareOn: (network: string) => string;
  copyLink: string;
  copied: string;
}

const NETWORKS = [
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    Icon: WhatsAppIcon,
    href: (url: string, title: string) => `https://wa.me/?text=${encodeURIComponent(`${title} ${url}`)}`,
  },
  {
    id: 'facebook',
    name: 'Facebook',
    Icon: FacebookIcon,
    href: (url: string) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`,
  },
  {
    id: 'x',
    name: 'X',
    Icon: XIcon,
    href: (url: string, title: string) =>
      `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`,
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    Icon: LinkedInIcon,
    href: (url: string) => `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(url)}`,
  },
] as const;

/** The page URL without any #section hash, read after mount. */
export function useShareUrl(): string {
  const [url, setUrl] = useState('');
  useEffect(() => {
    setUrl(`${window.location.origin}${window.location.pathname}`);
  }, []);
  return url;
}

interface ShareButtonsProps {
  title: string;
  labels: ShareLabels;
  /** `rail` = vertical round buttons; `row` = horizontal, WhatsApp emphasised */
  layout: 'rail' | 'row';
}

export default function ShareButtons({ title, labels, layout }: ShareButtonsProps) {
  const url = useShareUrl();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2000);
    return () => window.clearTimeout(timer);
  }, [copied]);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
    } catch {
      // Clipboard can be blocked (permissions, insecure context) — fall back to a prompt.
      window.prompt(labels.copyLink, url);
    }
  }

  return (
    <div className={`an-share an-share--${layout}`}>
      {NETWORKS.map(({ id, name, Icon, href }) => (
        <motion.a
          key={id}
          href={url ? href(url, title) : undefined}
          target="_blank"
          rel="noopener noreferrer"
          className={`an-share__btn an-share__btn--${id}`}
          aria-label={labels.shareOn(name)}
          title={labels.shareOn(name)}
          whileHover={{ y: -3 }}
          whileTap={{ scale: 0.92 }}
        >
          <Icon size={18} />
          {layout === 'row' && id === 'whatsapp' && <span>WhatsApp</span>}
        </motion.a>
      ))}

      <motion.button
        type="button"
        className="an-share__btn an-share__btn--copy"
        onClick={copyLink}
        aria-label={labels.copyLink}
        title={labels.copyLink}
        whileHover={{ y: -3 }}
        whileTap={{ scale: 0.92 }}
      >
        <AnimatePresence mode="wait" initial={false}>
          <motion.span
            key={copied ? 'done' : 'link'}
            className="an-share__icon"
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.4, opacity: 0 }}
            transition={{ duration: 0.15 }}
          >
            {copied ? <Check size={18} /> : <Link2 size={18} />}
          </motion.span>
        </AnimatePresence>
      </motion.button>

      <AnimatePresence>
        {copied && (
          <motion.span
            className="an-share__toast"
            role="status"
            initial={{ opacity: 0, y: 8, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8 }}
          >
            {labels.copied}
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
