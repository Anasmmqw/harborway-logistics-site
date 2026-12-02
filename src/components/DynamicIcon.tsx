import {
  Boxes,
  Building2,
  CheckCircle2,
  Cog,
  Compass,
  FileCheck2,
  Globe,
  HardHat,
  Network,
  Package,
  Pill,
  ShieldCheck,
  Ship,
  Sprout,
  Truck,
  Users,
  Warehouse,
} from 'lucide-react';
import type {IconName} from '../lib/siteContent';

interface DynamicIconProps {
  name: IconName;
  className?: string;
}

const ICON_MAP = {
  Ship,
  FileCheck2,
  Truck,
  Warehouse,
  Network,
  CheckCircle2,
  Compass,
  ShieldCheck,
  Users,
  Cog,
  Package,
  HardHat,
  Pill,
  Building2,
  Sprout,
  Globe,
  Boxes,
} as const;

export function DynamicIcon({name, className}: DynamicIconProps) {
  const IconComponent = ICON_MAP[name] ?? Ship;
  return <IconComponent className={className} aria-hidden="true" />;
}
