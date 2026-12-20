import { HugeiconsIcon, type IconSvgElement } from "@hugeicons/react";
import {
  Alert02Icon,
  ArrowDown01Icon,
  ArrowLeft01Icon,
  ArrowRight01Icon,
  ArrowUp01Icon,
  ArrowUpRight01Icon,
  BookOpen01Icon,
  Briefcase01Icon,
  Building06Icon,
  Calendar03Icon,
  Call02Icon,
  Cancel01Icon,
  CenterFocusIcon,
  CheckmarkCircle02Icon,
  Clock01Icon,
  ColorsIcon,
  Copy01Icon,
  Crown02Icon,
  DashboardSquare01Icon,
  Delete02Icon,
  Diamond01Icon,
  Download01Icon,
  FavouriteIcon,
  FilterIcon,
  FlowerIcon,
  FloppyDiskIcon,
  FrameIcon,
  FullScreenIcon,
  GitCompareIcon,
  GridIcon,
  Home01Icon,
  Home04Icon,
  Image01Icon,
  ImageCompositionIcon,
  ImageUploadIcon,
  InformationCircleIcon,
  LanguageSquareIcon,
  Layers01Icon,
  Layout01Icon,
  Leaf01Icon,
  Leaf02Icon,
  Link01Icon,
  Location01Icon,
  MagicWand01Icon,
  Mail01Icon,
  MinusSignIcon,
  Mortarboard02Icon,
  MoneyBag02Icon,
  PaintBoardIcon,
  PencilEdit02Icon,
  PlusSignIcon,
  PrinterIcon,
  Redo02Icon,
  RefreshIcon,
  RulerIcon,
  Search01Icon,
  Share08Icon,
  ShieldKeyIcon,
  SparklesIcon,
  SquareIcon,
  StarIcon,
  TextFontIcon,
  Tick02Icon,
  Undo02Icon,
  UserCircleIcon,
  UserIcon,
  UserMultipleIcon,
  ViewIcon,
  Edit02Icon,
} from "@hugeicons/core-free-icons";

/** The only icon set in this project: Hugeicons free (stroke rounded). */
export const ICONS = {
  alert: Alert02Icon,
  arrowDown: ArrowDown01Icon,
  arrowLeft: ArrowLeft01Icon,
  arrowRight: ArrowRight01Icon,
  arrowUp: ArrowUp01Icon,
  arrowUpRight: ArrowUpRight01Icon,
  book: BookOpen01Icon,
  briefcase: Briefcase01Icon,
  building: Building06Icon,
  calendar: Calendar03Icon,
  check: Tick02Icon,
  checkCircle: CheckmarkCircle02Icon,
  clock: Clock01Icon,
  close: Cancel01Icon,
  colors: ColorsIcon,
  compare: GitCompareIcon,
  copy: Copy01Icon,
  crown: Crown02Icon,
  dashboard: DashboardSquare01Icon,
  delete: Delete02Icon,
  diamond: Diamond01Icon,
  download: Download01Icon,
  edit: PencilEdit02Icon,
  rename: Edit02Icon,
  family: UserMultipleIcon,
  filter: FilterIcon,
  fit: CenterFocusIcon,
  flower: FlowerIcon,
  frame: FrameIcon,
  fullscreen: FullScreenIcon,
  graduation: Mortarboard02Icon,
  grid: GridIcon,
  heart: FavouriteIcon,
  home: Home01Icon,
  homeAlt: Home04Icon,
  image: Image01Icon,
  imageComposition: ImageCompositionIcon,
  info: InformationCircleIcon,
  language: LanguageSquareIcon,
  layers: Layers01Icon,
  layout: Layout01Icon,
  leaf: Leaf01Icon,
  leafAlt: Leaf02Icon,
  link: Link01Icon,
  location: Location01Icon,
  magic: MagicWand01Icon,
  mail: Mail01Icon,
  minus: MinusSignIcon,
  money: MoneyBag02Icon,
  palette: PaintBoardIcon,
  phone: Call02Icon,
  plus: PlusSignIcon,
  print: PrinterIcon,
  redo: Redo02Icon,
  refresh: RefreshIcon,
  ruler: RulerIcon,
  save: FloppyDiskIcon,
  search: Search01Icon,
  share: Share08Icon,
  shield: ShieldKeyIcon,
  sparkle: SparklesIcon,
  square: SquareIcon,
  star: StarIcon,
  text: TextFontIcon,
  undo: Undo02Icon,
  upload: ImageUploadIcon,
  user: UserIcon,
  userCircle: UserCircleIcon,
  view: ViewIcon,
} satisfies Record<string, IconSvgElement>;

export type IconName = keyof typeof ICONS;

interface IconProps {
  name: IconName;
  size?: number;
  strokeWidth?: number;
  className?: string;
  /** give a label only when the icon carries meaning on its own; otherwise it is hidden from screen readers */
  label?: string;
}

export function Icon({ name, size = 20, strokeWidth = 1.6, className, label }: IconProps) {
  return (
    <HugeiconsIcon
      icon={ICONS[name]}
      size={size}
      strokeWidth={strokeWidth}
      color="currentColor"
      className={className}
      aria-hidden={label ? undefined : true}
      aria-label={label}
      role={label ? "img" : undefined}
      focusable={false}
    />
  );
}
