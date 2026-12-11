// Brand marks for share buttons (lucide-react doesn't ship brand icons;
// X and LinkedIn paths match the footer's).

interface IconProps {
  size?: number;
}

function Svg({ size = 18, d }: IconProps & { d: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path fill="currentColor" d={d} />
    </svg>
  );
}

export function WhatsAppIcon(props: IconProps) {
  return (
    <Svg
      {...props}
      d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.7.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-2-1.2 7.4 7.4 0 0 1-1.4-1.7c-.1-.2 0-.4.1-.5l.4-.4.2-.4a.5.5 0 0 0 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.4.8 3.2.7a2.8 2.8 0 0 0 1.8-1.3 2.3 2.3 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3Z"
    />
  );
}

export function XIcon(props: IconProps) {
  return (
    <Svg
      {...props}
      d="M17.7 3h3.2l-7 8 8.2 10h-6.4l-5-6.2L5 21H1.8l7.5-8.6L1.4 3h6.6l4.5 5.7L17.7 3Zm-1.1 16.2h1.8L7 4.7H5.1l11.5 14.5Z"
    />
  );
}

export function LinkedInIcon(props: IconProps) {
  return (
    <Svg
      {...props}
      d="M6.5 8.8H3.3V21h3.2V8.8ZM4.9 3C3.8 3 3 3.8 3 4.8s.8 1.8 1.9 1.8 1.9-.8 1.9-1.8S6 3 4.9 3Zm16 11.2c0-3.6-1.9-5.3-4.5-5.3-2.1 0-3 1.1-3.5 1.9v-1.6H9.7V21h3.2v-6.5c0-1.7.3-3.4 2.4-3.4s2.2 1.9 2.2 3.5V21h3.2v-6.8Z"
    />
  );
}

export function FacebookIcon(props: IconProps) {
  return (
    <Svg
      {...props}
      d="M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.3A22 22 0 0 0 14.6 2C12.2 2 10.6 3.4 10.6 6.1v2.4H8v3.6h2.6V22H14v-9.9h2.7l.4-3.6Z"
    />
  );
}
