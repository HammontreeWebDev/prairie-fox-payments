import {
  AppWindow,
  ArrowRightLeft,
  Building2,
  Car,
  ChartLine,
  CreditCard,
  Cpu,
  CalendarClock,
  HandCoins,
  HardHat,
  Landmark,
  Puzzle,
  Receipt,
  ScanBarcode,
  ShoppingBasket,
  ShoppingCart,
  SlidersHorizontal,
  Smartphone,
  Sprout,
  Stethoscope,
  Tractor,
  TrendingDown,
  UtensilsCrossed,
  Wallet,
  Workflow,
} from "lucide-react";

/**
 * Every icon used anywhere on the site is registered here exactly once.
 * Adding a duplicate glyph to two keys is a bug — one icon, one meaning.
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
  // Solutions
  CreditCard,
  ScanBarcode,
  Smartphone,
  ShoppingCart,
  AppWindow,
  CalendarClock,
  ArrowRightLeft,
  Puzzle,
  Sprout,
  Receipt,
  // Industries
  UtensilsCrossed,
  ShoppingBasket,
  Car,
  Tractor,
  HardHat,
  Stethoscope,
  Building2,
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
