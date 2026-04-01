import type { ComponentType, SVGProps } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  Bath,
  Building2,
  ChevronDown,
  ClipboardList,
  Clock3,
  Hammer,
  Mail,
  MapPin,
  MapPinned,
  Menu,
  Moon,
  Phone,
  PlusSquare,
  Quote,
  Ruler,
  ShieldCheck,
  Star,
  Sun,
  UtensilsCrossed,
  X,
} from 'lucide-react'

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>

const iconMap: Record<string, IconComponent> = {
  'arrow-left': ArrowLeft,
  'arrow-right': ArrowRight,
  bath: Bath,
  'building-2': Building2,
  'chevron-down': ChevronDown,
  'clipboard-list': ClipboardList,
  'clock-3': Clock3,
  hammer: Hammer,
  mail: Mail,
  'map-pin': MapPin,
  'map-pinned': MapPinned,
  menu: Menu,
  moon: Moon,
  phone: Phone,
  'plus-square': PlusSquare,
  quote: Quote,
  ruler: Ruler,
  'shield-check': ShieldCheck,
  star: Star,
  sun: Sun,
  'utensils-crossed': UtensilsCrossed,
  x: X,
}

export function resolveIcon(name: string): IconComponent {
  return iconMap[name] ?? Building2
}
