import type { ReactElement, ReactNode } from "react";

type P = { className?: string };

const base = "h-5 w-5";

export const Icon = ({ name, className }: { name: string; className?: string }) => {
  const map: Record<string, (p: P) => ReactElement> = {
    brain: BrainIcon,
    plug: PlugIcon,
    chart: ChartIcon,
    cube: CubeIcon,
    code: CodeIcon,
    database: DatabaseIcon,
  };
  const C = map[name] ?? BrainIcon;
  return <C className={className} />;
};

const svg = (children: ReactNode, className?: string) => (
  <svg
    className={className ?? base}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth={1.6}
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    {children}
  </svg>
);

export const BrainIcon = ({ className }: P) =>
  svg(
    <>
      <path d="M12 5a3 3 0 0 0-6 0 3 3 0 0 0-1.7 5.5A3 3 0 0 0 5 16a3 3 0 0 0 4 2.8A3 3 0 0 0 12 21Z" />
      <path d="M12 5a3 3 0 0 1 6 0 3 3 0 0 1 1.7 5.5A3 3 0 0 1 19 16a3 3 0 0 1-4 2.8A3 3 0 0 1 12 21Z" />
      <path d="M12 5v16" />
    </>,
    className,
  );

export const PlugIcon = ({ className }: P) =>
  svg(
    <>
      <path d="M9 2v6M15 2v6" />
      <path d="M6 8h12v3a6 6 0 0 1-12 0Z" />
      <path d="M12 17v5" />
    </>,
    className,
  );

export const ChartIcon = ({ className }: P) =>
  svg(
    <>
      <path d="M3 3v18h18" />
      <path d="M7 15l3.5-4 3 3L21 6" />
    </>,
    className,
  );

export const CubeIcon = ({ className }: P) =>
  svg(
    <>
      <path d="M21 8.4 12 3 3 8.4v7.2L12 21l9-5.4Z" />
      <path d="m3 8.4 9 5.2 9-5.2M12 13.6V21" />
    </>,
    className,
  );

export const CodeIcon = ({ className }: P) =>
  svg(
    <>
      <path d="m8 6-6 6 6 6M16 6l6 6-6 6M14 3l-4 18" />
    </>,
    className,
  );

export const DatabaseIcon = ({ className }: P) =>
  svg(
    <>
      <ellipse cx="12" cy="5.5" rx="8" ry="3" />
      <path d="M4 5.5v13c0 1.7 3.6 3 8 3s8-1.3 8-3v-13" />
      <path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3" />
    </>,
    className,
  );

export const GithubIcon = ({ className }: P) => (
  <svg className={className ?? base} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.92c.58.1.79-.25.79-.56v-2c-3.2.7-3.88-1.37-3.88-1.37-.53-1.35-1.3-1.71-1.3-1.71-1.06-.72.08-.71.08-.71 1.17.08 1.79 1.2 1.79 1.2 1.04 1.79 2.73 1.27 3.4.97.1-.76.4-1.28.74-1.57-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.47.11-3.06 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.77.12 3.06.74.81 1.18 1.84 1.18 3.1 0 4.43-2.69 5.4-5.25 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
  </svg>
);

export const PinIcon = ({ className }: P) =>
  svg(
    <>
      <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
      <circle cx="12" cy="10" r="2.6" />
    </>,
    className,
  );

export const ArrowIcon = ({ className }: P) =>
  svg(
    <>
      <path d="M5 12h14M13 6l6 6-6 6" />
    </>,
    className,
  );

export const PlayIcon = ({ className }: P) => (
  <svg className={className ?? base} viewBox="0 0 24 24" fill="currentColor">
    <path d="M8.5 5.9a1 1 0 0 1 1.5-.87l9 5.2a1 1 0 0 1 0 1.74l-9 5.2a1 1 0 0 1-1.5-.87Z" />
  </svg>
);

export const PauseIcon = ({ className }: P) => (
  <svg className={className ?? base} viewBox="0 0 24 24" fill="currentColor">
    <path d="M8.2 5.5a1 1 0 0 1 1 1v11a1 1 0 1 1-2 0v-11a1 1 0 0 1 1-1Z" />
    <path d="M15.8 5.5a1 1 0 0 1 1 1v11a1 1 0 1 1-2 0v-11a1 1 0 0 1 1-1Z" />
  </svg>
);

export const FullscreenIcon = ({ className }: P) =>
  svg(
    <>
      <path d="M4 9V6a2 2 0 0 1 2-2h3" />
      <path d="M20 9V6a2 2 0 0 0-2-2h-3" />
      <path d="M4 15v3a2 2 0 0 0 2 2h3" />
      <path d="M20 15v3a2 2 0 0 1-2 2h-3" />
    </>,
    className,
  );

export const FullscreenExitIcon = ({ className }: P) =>
  svg(
    <>
      <path d="M9 4v3a2 2 0 0 1-2 2H4" />
      <path d="M15 4v3a2 2 0 0 0 2 2h3" />
      <path d="M9 20v-3a2 2 0 0 0-2-2H4" />
      <path d="M15 20v-3a2 2 0 0 1 2-2h3" />
    </>,
    className,
  );

export const VolumeIcon = ({ className }: P) =>
  svg(
    <>
      <path d="M11 5 6.5 9H3v6h3.5L11 19Z" />
      <path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 6a9 9 0 0 1 0 12" />
    </>,
    className,
  );

export const VolumeMutedIcon = ({ className }: P) =>
  svg(
    <>
      <path d="M11 5 6.5 9H3v6h3.5L11 19Z" />
      <path d="m16 9 5 6M21 9l-5 6" />
    </>,
    className,
  );

export const ClockIcon = ({ className }: P) =>
  svg(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 3" />
    </>,
    className,
  );

export const SparkIcon = ({ className }: P) =>
  svg(
    <>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M18 6l-2.5 2.5M8.5 15.5 6 18" />
      <circle cx="12" cy="12" r="2.5" />
    </>,
    className,
  );

export const CheckIcon = ({ className }: P) =>
  svg(
    <>
      <path d="m4 12.5 5 5L20 6.5" />
    </>,
    className,
  );

export const BadgeIcon = ({ className }: P) =>
  svg(
    <>
      <circle cx="12" cy="9" r="6" />
      <path d="m8.5 14-1.5 7 5-2.5L17 21l-1.5-7" />
    </>,
    className,
  );

export const CapIcon = ({ className }: P) =>
  svg(
    <>
      <path d="M2 9.5 12 5l10 4.5-10 4.5Z" />
      <path d="M6 11.5V16c0 1.7 2.7 3 6 3s6-1.3 6-3v-4.5" />
      <path d="M22 9.5V15" />
    </>,
    className,
  );

export const GlobeIcon = ({ className }: P) =>
  svg(
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3Z" />
    </>,
    className,
  );
