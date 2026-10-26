import {
  AppWindow,
  ArrowRightLeft,
  BadgePercent,
  Boxes,
  Briefcase,
  Building2,
  Calculator,
  CalendarClock,
  Car,
  ChartLine,
  ChartPie,
  Check,
  ChevronDown,
  CircleAlert,
  ClipboardPlus,
  ContactRound,
  Cpu,
  CreditCard,
  Crosshair,
  Globe,
  HandCoins,
  Handshake,
  Landmark,
  LoaderCircle,
  MapPin,
  Medal,
  Phone,
  Puzzle,
  Receipt,
  Scale,
  ScanBarcode,
  ShoppingBasket,
  ShoppingCart,
  SlidersHorizontal,
  Smartphone,
  Split,
  Sprout,
  Stethoscope,
  Store,
  Tag,
  Tractor,
  TrendingDown,
  UsersRound,
  UtensilsCrossed,
  Wallet,
  Workflow,
  Wrench,
} from "lucide-react";

/**
 * Every icon used anywhere on the site is registered here exactly once.
 * Adding a duplicate glyph to two keys is a bug: one icon, one meaning.
 */
const registry = {
  // Money-side benefits (home)
  Wallet,
  HandCoins,
  TrendingDown,
  Landmark,
  SlidersHorizontal,
  ChartLine,
  Workflow,
  Cpu,
  // Solutions: Take Payments
  CreditCard,
  Smartphone,
  ShoppingCart,
  AppWindow,
  CalendarClock,
  ArrowRightLeft,
  // Solutions: Run the Business
  ScanBarcode,
  Boxes,
  UsersRound,
  ChartPie,
  // Solutions: Connect the Business
  Calculator,
  ContactRound,
  ClipboardPlus,
  Globe,
  Puzzle,
  // Solutions: Manage the Money
  BadgePercent,
  Briefcase,
  Sprout,
  Receipt,
  // Industries: primary
  Crosshair,
  UtensilsCrossed,
  Wrench,
  // Industries: secondary
  ShoppingBasket,
  Car,
  Tractor,
  Stethoscope,
  Building2,
  // Pricing models
  Tag,
  Scale,
  Split,
  // About: Wes at a glance
  MapPin,
  Medal,
  Store,
  Handshake,
  // Interface: header and contact form
  Phone,
  ChevronDown,
  Check,
  CircleAlert,
  LoaderCircle,
};

export default function Icon({ name, className = "w-5 h-5", strokeWidth = 1.5 }) {
  const Glyph = registry[name];

  if (!Glyph) return null;

  return (
    <Glyph
      className={className}
      strokeWidth={strokeWidth}
      aria-hidden="true"
      focusable="false"
    />
  );
}
