/* «Хэн ч заагаагүй — өөрөө сурсан 6 зүйл»: слайдын агуулга.
   Вэб (src/app/page.tsx) болон PowerPoint (scripts/build-pptx.mjs) хоёулаа эндээс уншина. */

import type { LucideIcon } from "lucide-react";
import {
  Baby,
  Bike,
  Blocks,
  CalendarDays,
  Droplets,
  Eye,
  Footprints,
  Globe,
  Hand,
  HandGrab,
  House,
  Layers,
  LayoutGrid,
  Lightbulb,
  Map,
  MapPin,
  MousePointerClick,
  Repeat,
  RotateCcw,
  Scale,
  Smartphone,
  Smile,
  Target,
  Timer,
  TrainFront,
  TrendingUp,
  Trophy,
  Users,
} from "lucide-react";

/* ------------------------------------------------------------------ */
/* Types                                                               */
/* ------------------------------------------------------------------ */

export type Chip = { icon: LucideIcon; text: string };
export type Stat = { icon: LucideIcon; num: string; label: string };
export type Photo = {
  src: string;
  alt: string;
  badge: string;
  credit: string; // CC лицензийн зохиогч · лиценз
};

export type Topic = {
  key: string;
  name: string;
  icon: LucideIcon;
  img: string; // нүүр, төгсгөлийн жижиг зураг
};

export type CoverSlide = {
  kind: "cover";
  name: string;
  tag: string;
  title: string; // HTML (mark)
  sub: string;
};
export type IdeaSlide = {
  kind: "idea";
  name: string;
  topic: number; // 0..5
  title: string; // HTML (mark)
  idea: string;
  chips: Chip[];
  example: string;
  photo: Photo;
  inset?: Photo; // нэмэлт жижиг зураг
};
export type CaseSlide = {
  kind: "case";
  name: string;
  topic: number;
  where: Chip[];
  title: string; // HTML (mark)
  stats: Stat[];
  insight: string;
  photo: Photo;
  src: string;
};
export type ThanksSlide = {
  kind: "thanks";
  name: string;
  tag: string;
  title: string;
  sub: string;
};

export type Slide = CoverSlide | IdeaSlide | CaseSlide | ThanksSlide;

/* ------------------------------------------------------------------ */
/* Helpers                                                             */
/* ------------------------------------------------------------------ */

export const mark = (w: string) =>
  `<em class='mark'>${w}<svg class='scr' viewBox='0 0 200 20' preserveAspectRatio='none' aria-hidden='true'><path pathLength='1' d='M3 13 C 40 5, 90 17, 130 10 S 185 6, 197 12'/></svg></em>`;

export const DECK_TITLE = "Өөрөө сурсан 6 зүйл";

export const TOPICS: Topic[] = [
  { key: "laugh", name: "Инээх, уйлах", icon: Smile, img: "/images/laugh.jpg" },
  { key: "grasp", name: "Барих, шүүрэх", icon: HandGrab, img: "/images/grasp.jpg" },
  { key: "bike", name: "Дугуй унах", icon: Bike, img: "/images/bike.jpg" },
  { key: "phone", name: "Утас, апп", icon: Smartphone, img: "/images/tablet.jpg" },
  { key: "mistake", name: "Алдаанаас суралцах", icon: RotateCcw, img: "/images/blocks.jpg" },
  { key: "home", name: "Гэрээ таних", icon: House, img: "/images/ger.jpg" },
];

/* ------------------------------------------------------------------ */
/* Slides: нүүр + 6 × (жишээ, кейс) + баярлалаа = 14                    */
/* ------------------------------------------------------------------ */

export const slides: Slide[] = [
  /* ============ 0. НҮҮР ============ */
  {
    kind: "cover",
    name: "Нүүр",
    tag: "Бие даалт · Хүний хөгжил",
    title: `Хэн ч заагаагүй — ${mark("өөрөө")} сурсан 6 зүйл`,
    sub: "Хүн төрөлхийн суралцагч. Зургаан жишээ, зургаан бодит кейс.",
  },

  /* ============ 01 · ИНЭЭХ, УЙЛАХ ============ */
  {
    kind: "idea",
    name: "Инээх, уйлах",
    topic: 0,
    title: `${mark("Инээх")}, уйлах`,
    idea: "Баярлах, гуних илэрхийллийг хэн ч заадаггүй — төрөхдөө л мэддэг.",
    chips: [
      { icon: Droplets, text: "Төрмөгцөө уйлна" },
      { icon: Smile, text: "≈ 6 долоо хоногт инээнэ" },
      { icon: Globe, text: "Бүх соёлд ижил" },
    ],
    example: "Нярай өлсөхөөрөө уйлж, ээжийгээ хараад инээдэг.",
    photo: {
      src: "/images/laugh.jpg",
      alt: "Монгол охин хонины нэхий дээр сууж инээмсэглэж байна",
      badge: "ЖИШЭЭ · 01",
      credit: "Nick Farnhill · CC BY-SA",
    },
    inset: {
      src: "/images/cry.jpg",
      alt: "Нярай хүүхэд уйлж байна",
      badge: "УЙЛАХ",
      credit: "Pospiech · CC BY-SA",
    },
  },
  {
    kind: "case",
    name: "Инээх, уйлах · Кейс",
    topic: 0,
    where: [
      { icon: MapPin, text: "Афин, Грек" },
      { icon: CalendarDays, text: "2004" },
    ],
    title: `${mark("Хараагүй")} тамирчдын царай`,
    stats: [
      { icon: Trophy, num: "2004", label: "олимп, паралимп · жүдо" },
      { icon: Globe, num: "23", label: "улсын тамирчин" },
      { icon: Eye, num: "=", label: "хараатай, хараагүйн царай ижил" },
    ],
    insight: "Төрөлхийн хараагүй тамирчид ялалт, ялагдлаа яг адилхан илэрхийлэв.",
    photo: {
      src: "/images/smile-case.jpg",
      alt: "Монгол жүдочин Д. Өлзийбаяр ялалтаа гараа өргөн тэмдэглэж байна",
      badge: "МАЦУМОТО · 2009",
      credit: "Монгол жүдочин Д. Өлзийбаяр · Mongol1199 · CC BY-SA · жишээ зураг",
    },
    src: "Matsumoto & Willingham, J. of Personality and Social Psychology, 2009",
  },

  /* ============ 02 · БАРИХ, ШҮҮРЭХ ============ */
  {
    kind: "idea",
    name: "Барих, шүүрэх",
    topic: 1,
    title: `Барих, ${mark("шүүрэх")}`,
    idea: "Хуруугаа хөдөлгөж, онилж, атгахыг нярай өөрөө оролдож олдог.",
    chips: [
      { icon: Hand, text: "Төрөхдөө атгана" },
      { icon: Target, text: "Харж онилно" },
      { icon: HandGrab, text: "≈ 4 сартайд шүүрнэ" },
    ],
    example: "Хэн ч заагаагүй ч нярай тоглоомоо шүүрч аваад ам руугаа хийдэг.",
    photo: {
      src: "/images/grasp.jpg",
      alt: "Наадмын талбайд жаахан монгол охин газраас юм шүүрч авч байна",
      badge: "ЖИШЭЭ · 02",
      credit: "Marcin Konsek · CC BY-SA",
    },
  },
  {
    kind: "case",
    name: "Барих, шүүрэх · Кейс",
    topic: 1,
    where: [
      { icon: MapPin, text: "Индианагийн их сургууль" },
      { icon: CalendarDays, text: "1993" },
    ],
    title: `Нярай бүр ${mark("өөрийн")} арга олсон`,
    stats: [
      { icon: Baby, num: "4", label: "нярайг долоо хоног бүр ажиглав" },
      { icon: Timer, num: "12–22", label: "долоо хоногтойд анх шүүрэв" },
      { icon: LayoutGrid, num: "4", label: "өөр өөр арга" },
    ],
    insight: "Нэг ч нярайд заагаагүй — бүгд өөр замаар ижил чадварт хүрэв.",
    photo: {
      src: "/images/grasp-case.jpg",
      alt: "Наадамд хоёр монгол хүүхэд зүлгэн дээр сууж юм барьж тоглож байна",
      badge: "ЭСТЕР ТЭЛЕН",
      credit: "Marcin Konsek · CC BY-SA · жишээ зураг",
    },
    src: "Thelen et al., Child Development, 1993",
  },

  /* ============ 03 · ДУГУЙ УНАХ ============ */
  {
    kind: "idea",
    name: "Дугуй унах",
    topic: 2,
    title: `Дугуй ${mark("унах")}`,
    idea: "Тэнцвэрийг үгээр заах боломжгүй — бие өөрөө мэдэрч сурдаг.",
    chips: [
      { icon: Scale, text: "Тэнцвэрээ олно" },
      { icon: Repeat, text: "Дахин дахин" },
      { icon: Bike, text: "Нэг сурвал мартахгүй" },
    ],
    example: "«Яаж тэнцвэрээ барьдаг вэ?» гэвэл хэн ч тайлбарлаж чаддаггүй.",
    photo: {
      src: "/images/bike.jpg",
      alt: "Горхи-Тэрэлжийн тал нутагт охин дугуй унаж, тугал хажуугаар нь гүйж байна",
      badge: "ЖИШЭЭ · 03 · ТЭРЭЛЖ",
      credit: "Marcin Konsek · CC BY-SA",
    },
  },
  {
    kind: "case",
    name: "Дугуй унах · Кейс",
    topic: 2,
    where: [
      { icon: MapPin, text: "Хантсвилл, АНУ" },
      { icon: CalendarDays, text: "2015" },
    ],
    title: `«${mark("Урвуу")} жолоотой дугуй»`,
    stats: [
      { icon: Timer, num: "8", label: "сарын дараа том хүн дахин сурав" },
      { icon: Baby, num: "2", label: "долоо хоногт 6 настай хүү нь сурав" },
      { icon: Repeat, num: "5", label: "минут · өдөр бүр оролдов" },
    ],
    insight: "Жолоо урвуу эргэдэг дугуйг хүүхэд том хүнээс хэд дахин хурдан эзэмшив.",
    photo: {
      src: "/images/bike-case.jpg",
      alt: "Хүү дугуй унаж инээмсэглэж байна",
      badge: "ДЕСТИН СЭНДЛИН",
      credit: "PRA · CC BY · жишээ зураг",
    },
    src: "Sandlin, «The Backwards Brain Bicycle», Smarter Every Day, 2015",
  },

  /* ============ 04 · УТАС, АПП ============ */
  {
    kind: "idea",
    name: "Утас, апп",
    topic: 3,
    title: `Гар утас, ${mark("апп")}`,
    idea: "Сониуч зан бол хамгийн сайн багш.",
    chips: [
      { icon: MousePointerClick, text: "Дарж үзнэ" },
      { icon: Users, text: "Бие биеэсээ" },
      { icon: Lightbulb, text: "Өөрөө нээнэ" },
    ],
    example: "2 настай хүүхэд заавар уншилгүй утаснаас дуртай апп-аа олдог.",
    photo: {
      src: "/images/tablet.jpg",
      alt: "Жаахан хүүхэд таблет ашиглаж байна",
      badge: "ЖИШЭЭ · 04",
      credit: "Intel Free Press · CC BY-SA",
    },
  },
  {
    kind: "case",
    name: "Утас, апп · Кейс",
    topic: 3,
    where: [
      { icon: MapPin, text: "Этиопын хоёр тосгон" },
      { icon: CalendarDays, text: "2012" },
    ],
    title: `Хайрцагтай ${mark("таблет")}, 0 заавар`,
    stats: [
      { icon: Timer, num: "4", label: "минутад хайрцгийг онгойлгож асаав" },
      { icon: LayoutGrid, num: "47", label: "апп · өдөрт · хүүхэд бүр" },
      { icon: Lightbulb, num: "5", label: "сарын дараа Android-ыг өөрчилсөн" },
    ],
    insight: "Бичиг үсэггүй хүүхдүүд хэнээр ч заалгалгүй бүгдийг өөрсдөө олсон.",
    photo: {
      src: "/images/kids-devices.jpg",
      alt: "Африкийн хүүхдүүд зөөврийн компьютер ашиглаж байна",
      badge: "ONE LAPTOP PER CHILD",
      credit: "RudolfSimon · CC BY-SA · жишээ зураг",
    },
    src: "Negroponte, MIT Technology Review, 2012",
  },

  /* ============ 05 · АЛДААНААС СУРАЛЦАХ ============ */
  {
    kind: "idea",
    name: "Алдаанаас суралцах",
    topic: 4,
    title: `${mark("Алдаанаасаа")} суралцах`,
    idea: "Нурсан цамхаг бүр дараагийнхыг илүү бат болгодог.",
    chips: [
      { icon: Blocks, text: "Барина" },
      { icon: Layers, text: "Нурна" },
      { icon: TrendingUp, text: "Илүү сайн барина" },
    ],
    example: "Халуун аяганд нэг хүрсэн хүүхэд дахиж хүрдэггүй.",
    photo: {
      src: "/images/blocks.jpg",
      alt: "Жаахан охин шоогоор юм барьж байна",
      badge: "ЖИШЭЭ · 05",
      credit: "Shixart1985 · CC BY",
    },
  },
  {
    kind: "case",
    name: "Алдаанаас суралцах · Кейс",
    topic: 4,
    where: [
      { icon: MapPin, text: "Нью-Йоркийн их сургууль" },
      { icon: CalendarDays, text: "2012" },
    ],
    title: `Цагт ${mark("17")} удаа унана`,
    stats: [
      { icon: RotateCcw, num: "17", label: "удаа унана · цагт" },
      { icon: Footprints, num: "2,368", label: "алхам · цагт" },
      { icon: TrendingUp, num: "14,000", label: "алхам · өдөрт" },
    ],
    insight: "Унах нь бүтэлгүйтэл биш — алхаж сурах арга нь.",
    photo: {
      src: "/images/walk-case.jpg",
      alt: "Наадмын талбайд жаахан монгол охин алхаж байна",
      badge: "КАРЕН АДОЛЬФ · NYU",
      credit: "Marcin Konsek · CC BY-SA · жишээ зураг",
    },
    src: "Adolph et al., Psychological Science, 2012",
  },

  /* ============ 06 · ГЭРЭЭ ТАНИХ ============ */
  {
    kind: "idea",
    name: "Гэрээ таних",
    topic: 5,
    title: `Өөрийн ${mark("гэр")} орноо таних`,
    idea: "Гэрийнхээ үнэр, дуу, замыг хүүхэд хэн ч заалгүй цээжилдэг.",
    chips: [
      { icon: House, text: "Холоос таньна" },
      { icon: Map, text: "Замаа санана" },
      { icon: Users, text: "Гэр бүлээ мэднэ" },
    ],
    example: "Бага хүүхэд олон гэрийн дундаас өөрийнхөө гэрийг таньж гүйдэг.",
    photo: {
      src: "/images/ger.jpg",
      alt: "Монгол хүүхэд гэрийнхээ үүдэнд зогсож байна",
      badge: "ЖИШЭЭ · 06",
      credit: "Niek van Son · CC BY",
    },
  },
  {
    kind: "case",
    name: "Гэрээ таних · Кейс",
    topic: 5,
    where: [
      { icon: MapPin, text: "Хандва, Энэтхэг" },
      { icon: CalendarDays, text: "1986 → 2012" },
    ],
    title: `${mark("25")} жилийн дараа гэрээ олсон`,
    stats: [
      { icon: Baby, num: "5", label: "настайдаа галт тэргэнд төөрөв" },
      { icon: TrainFront, num: "1,000+", label: "км холдсон" },
      { icon: House, num: "25", label: "жилийн дараа гэртээ" },
    ],
    insight: "Сару Бриерли бага насны дурсамжаараа Google Earth-ээс гэрээ олсон.",
    photo: {
      src: "/images/khandwa.jpg",
      alt: "Энэтхэгийн Хандва хотын төмөр замын буудал",
      badge: "САРУ БРИЕРЛИ",
      credit: "Anup Sadi · CC BY-SA",
    },
    src: "Brierley, «A Long Way Home», 2013",
  },

  /* ============ 13. БАЯРЛАЛАА ============ */
  {
    kind: "thanks",
    name: "Баярлалаа",
    tag: "Төгсгөл",
    title: `Анхаарал хандуулсанд ${mark("баярлалаа")}`,
    sub: "Хамгийн сайн багш — сониуч зан, оролдлого, алдаа.",
  },
];
