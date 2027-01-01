import { ArrowLeftRight, ArrowRight, BadgeCheck, BellRing, BookOpen, BookOpenText, BookUser, Briefcase, Building2, Cable, Calculator, CalendarCheck, CalendarDays, ChartLine, Check, ChevronDown, CircleCheck, CircleOff, CircleQuestionMark, Clock, CloudUpload, Compass, CreditCard, Dumbbell, Earth, Factory, Flag, FileCheck, FileText, FlaskConical, Globe, GraduationCap, Handshake, Headset, House, IndianRupee, Infinity as InfinityIcon, KeyRound, Landmark, Layers, LayoutGrid, LifeBuoy, Link2, List, Lock, Mail, MapPin, Megaphone, MessageCircle, MessagesSquare, Minus, Palette, PencilLine, Phone, Plus, Puzzle, QrCode, Receipt, Ruler, Scale, Scissors, Search, Send, ShieldCheck, Ship, ShoppingBag, Smartphone, Sparkles, Sprout, SquareKanban, Stamp, Star, Stethoscope, Store, Tag, Target, TrendingUp, UserCog, Users, Utensils, Wallet, Wrench, X, Zap } from "lucide-react";

/**
 * One icon family for the whole site: Lucide, one colour, one stroke weight.
 * The keys are the names already used in lib/*; change a drawing here, once.
 * Render icons on the server and pass them to client components as props.
 */
const ICONS = {
  Globe: Globe,
  ShoppingBag: ShoppingBag,
  CreditCard: CreditCard,
  ChatCircleDots: MessageCircle,
  ChartLineUp: ChartLine,
  Receipt: Receipt,
  Kanban: SquareKanban,
  UsersThree: Users,
  Briefcase: Briefcase,
  PlugsConnected: Cable,
  Compass: Compass,
  SquaresFour: LayoutGrid,
  Megaphone: Megaphone,
  Lifebuoy: LifeBuoy,
  MagnifyingGlass: Search,
  Target: Target,
  MapPin: MapPin,
  Sparkle: Sparkles,
  MegaphoneSimple: Send,
  RocketLaunch: Flag,
  TrendUp: TrendingUp,
  Storefront: Store,
  ForkKnife: Utensils,
  FirstAidKit: Stethoscope,
  GraduationCap: GraduationCap,
  Factory: Factory, Flag,
  Boat: Ship,
  Buildings: Building2,
  House: House,
  ArrowRight: ArrowRight,
  ClockCountdown: Clock,
  CalendarDots: CalendarDays,
  Key: KeyRound,
  ShieldCheck: ShieldCheck,
  EnvelopeSimple: Mail,
  PhoneCall: Phone,
  Flask: FlaskConical,
  BookOpen: BookOpen,
  Question: CircleQuestionMark,
  Tag: Tag,
  Scissors: Scissors,
  Ruler: Ruler,
  PuzzlePiece: Puzzle,
  PiggyBank: Wallet,
  Lightning: Zap,
  UserCircleGear: UserCog,
  CloudArrowUp: CloudUpload,
  LockKey: Lock,
  PaintBrush: Palette,
  Wrench: Wrench,
  PencilSimpleLine: PencilLine,
  Confetti: BadgeCheck,
  FileText: FileText,
  Link: Link2,
  GlobeHemisphereWest: Earth,
  HandHeart: Handshake,
  Barbell: Dumbbell,
  Scales: Scale,
  Calculator: Calculator,
  Stamp: Stamp,
  List: List,
  X: X,
  CaretDown: ChevronDown,
  DeviceMobile: Smartphone,
  Plant: Sprout,
  ChatsCircle: MessagesSquare,
  Star: Star,
  Check: Check,
  CheckCircle: CircleCheck,
  ArrowsLeftRight: ArrowLeftRight,
  BookOpenText: BookOpenText,
  CalendarCheck: CalendarCheck,
  BellRinging: BellRing,
  HandWaving: Headset,
  Plus: Plus,
  Minus: Minus,
  Stack: Layers,
  Bank: Landmark,
  AddressBook: BookUser,
  Infinity: InfinityIcon,
  "custom:stamp": Stamp,
  "custom:rupee-slash": CircleOff,
  "custom:rupee-coin": IndianRupee,
  "custom:tailor-tape": Ruler,
  "custom:upi-arrow": QrCode,
  "custom:kirana": Store,
  "custom:gst-stamp": FileCheck,
} as const;

export type IconName = keyof typeof ICONS;

type Props = {
  name: string;
  size?: number;
  className?: string;
  /** Accessible label. Omit for decorative icons (rendered aria-hidden). */
  label?: string;
};

export function Icon({ name, size = 24, className, label }: Props) {
  const C = ICONS[name as IconName];
  return C ? <C size={size} strokeWidth={1.75} className={`wb-ic${className ? ` ${className}` : ""}`} {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })} /> : null;
}
