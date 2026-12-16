import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Cpu,
  ExternalLink,
  Mail,
  Menu,
  Network,
  X,
  type LucideIcon,
} from "lucide-react";

const icons = {
  arrow_forward: ArrowRight,
  arrow_outward: ArrowUpRight,
  keyboard_arrow_down: ChevronDown,
  close: X,
  open_in_new: ExternalLink,
  hub: Network,
  memory: Cpu,
  menu: Menu,
  check_circle: CheckCircle2,
  mail: Mail,
} as const satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof icons;

type IconProps = {
  name: IconName;
  className?: string;
  size?: number;
  strokeWidth?: number;
};

export default function Icon({ name, className = "", size = 24, strokeWidth = 1.5 }: IconProps) {
  const Component = icons[name];
  return (
    <Component
      className={`shrink-0 ${className}`}
      size={size}
      strokeWidth={strokeWidth}
      aria-hidden="true"
    />
  );
}
