// Decorative icons. The text or aria-label next to them carries the meaning.
type IconProps = { className?: string };

function Icon({
  className,
  children,
}: IconProps & { children: React.ReactNode }) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      viewBox="0 0 18 18"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      className={className}
    >
      {children}
    </svg>
  );
}

export const ArrowLeftIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M15 9H4M9 4 4 9l5 5" />
  </Icon>
);

export const PlayIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M5 3l10 6-10 6z" fill="currentColor" stroke="none" />
  </Icon>
);

export const StarIcon = (props: IconProps) => (
  <Icon {...props}>
    <path
      d="m9 1.500 2.300 4.800 5.200.700-3.800 3.600.9 5.200L9 13.300l-4.600 2.500.9-5.200L1.500 7l5.200-.700z"
      fill="currentColor"
      stroke="none"
    />
  </Icon>
);

export const ChevronDownIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="m4.500 6.500 4.500 4.500 4.500-4.500" />
  </Icon>
);

export const CloseIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="m4.500 4.500 9 9m0-9-9 9" />
  </Icon>
);

export const HeartIcon = (props: IconProps) => (
  <Icon {...props}>
    <path d="M9 15.500S2 11.300 2 6.800C2 4.700 3.600 3 5.600 3c1.400 0 2.700.8 3.400 2 .7-1.200 2-2 3.400-2C14.400 3 16 4.700 16 6.800c0 4.500-7 8.700-7 8.700Z" />
  </Icon>
);
