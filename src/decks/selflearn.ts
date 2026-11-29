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
  {
    key: "grasp",
    name: "Барих, шүүрэх",
    icon: HandGrab,
    img: "/images/grasp.jpg",
  },
  { key: "bike", name: "Дугуй унах", icon: Bike, img: "/images/bike.jpg" },
  {
    key: "phone",
    name: "Утас, апп",
    icon: Smartphone,
    img: "/images/tablet.jpg",
  },
  {
    key: "mistake",
    name: "Алдаанаас суралцах",
    icon: RotateCcw,
    img: "/images/blocks.jpg",
  },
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
<<<<<<< Updated upstream
    tag: "Бие даалт · Хүний хөгжил",
    title: `Хэнээр ч заалгаагүй — ${mark("өөрөө")} сурсан 6 зүйл`,
    sub: "Хүн төрөлхийн суралцагч. Зургаан жишээ, зургаан бодит кейс.",
=======
    tag: " ",
    title: `Хэн ч заагаагүй, ${mark("өөрөө")} сурсан 6 зүйл`,
    sub: " ",
>>>>>>> Stashed changes
  },

  /* ============ 01 · ИНЭЭХ, УЙЛАХ ============ */
  {
    kind: "idea",
    name: "Инээх, уйлах",
    topic: 0,
    title: `${mark("Инээх")}, уйлах`,
    idea: "Инээх, уйлах нь хүн төрсөн цагаасаа эхлэн аажмаар илэрхийлж сурдаг сэтгэл хөдлөлийн нэг хэлбэр юм.",
    chips: [
      { icon: Droplets, text: "Нярай хүүхэд төрөхдөө уйлж чаддаг." },
      { icon: Smile, text: "6 долоо хоног орчимд инээмсэглэж эхэлдэг." },
      { icon: Globe, text: "Өсөж хөгжихийн хэрээр сэтгэл хөдлөлөө олон янзаар илэрхийлдэг." },
    ],
    example: "Хүүхэд өлсөхөөрөө уйлж, ээжийгээ хараад инээмсэглэдэг.",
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
    insight:
      "Төрөлхийн хараагүй тамирчид ялалт, ялагдлаа яг адилхан илэрхийлэв.",
    photo: {
      src: "/images/smile-case.jpg",
      alt: "Монгол жүдочин Д. Өлзийбаяр ялалтаа гараа өргөн тэмдэглэж байна",
      badge: "МАЦУМОТО · 2009",
      credit:
        "Монгол жүдочин Д. Өлзийбаяр · Mongol1199 · CC BY-SA · жишээ зураг",
    },
    src: "Matsumoto & Willingham, J. of Personality and Social Psychology, 2009",
  },

  /* ============ 02 · БАРИХ, ШҮҮРЭХ ============ */
  {
    kind: "idea",
    name: "Барих, атгах",
    topic: 1,
    title: `Барих, ${mark("атгах")}`,
    idea: "Хүүхэд өсөж хөгжих явцдаа гараараа эд зүйл барьж, атгаж, орчноо таньж эхэлдэг.",
    chips: [
      { icon: Hand, text: "Төрөлхийн атгах рефлекс" },
      { icon: Target, text: "Гарын хөдөлгөөний хөгжил" },
      { icon: HandGrab, text: "Гарын эв дүй" },
    ],
    example: "Хүүхэд тоглоомоо барьж, амандаа хийж үзэх зэргээр эд зүйлсийг таньж мэддэг.",
    photo: {
      src: "/images/grasp.jpg",
      alt: "Наадмын талбайд жаахан монгол охин газраас юм шүүрч авч байна",
      badge: "ЖИШЭЭ · 02",
      credit: "Marcin Konsek · CC BY-SA",
    },
  },
  {
    kind: "case",
    name: "Барих, атгах · Кейс",
    topic: 1,
    where: [
      { icon: MapPin, text: "Индианагийн их сургууль" },
      { icon: CalendarDays, text: "1993" },
    ],
    title: `Нярай бүр ${mark("өөрийн")} арга барилтай`,
    stats: [
      { icon: Baby, num: "4", label: "Судалгаанд хамрагдсан нярай" },
      { icon: Timer, num: "12–22", label: "Долоо хоногтойдоо эд зүйл барьж эхэлсэн" },
      { icon: LayoutGrid, num: "4", label: "Өөр өөр арга барил" },
    ],
    insight: "Хүүхэд бүр өөрийн хөдөлгөөн, оролдлогоор эд зүйл барьж сурдаг. Сурах арга нь өөр боловч эзэмшсэн чадвар нь ижил байжээ.",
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
    idea: "Хүүхэд өөрийн оролдлого, туршлагаар тэнцвэрээ олж, дугуй унаж сурдаг.",
    chips: [
      { icon: Scale, text: "Тэнцвэрээ хадгалах" },
      { icon: Repeat, text: "Жолоогоо удирдах" },
      { icon: Bike, text: "Айдсаа даван туулах" },
    ],
    example: "Хүүхэд анх дугуй унахдаа олон удаа унаж болох ч дахин оролдсоор бие даан унаж сурдаг.",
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
    title: `${mark("Эсрэг")} жолоодлоготой дугуй`,
    stats: [
<<<<<<< Updated upstream
  { icon: Timer, num: "8", label: "сар · насанд хүрсэн хүн" },
  { icon: Baby, num: "2", label: "долоо хоног · 6 настай хүүхэд" },
  { icon: Repeat, num: "5", label: "минут · өдөр бүрийн оролдлого" },
],
    insight: "Жолоо нь эсрэг чиглэлд эргэдэг дугуйг 6 настай хүүхэд насанд хүрсэн хүнээс илүү хурдан унаж сурсан байна.",
=======
      { icon: Timer, num: "8", label: "сарын дараа том хүн дахин сурав" },
      { icon: Baby, num: "2", label: "долоо хоногт 6 настай хүү нь сурав" },
      { icon: Repeat, num: "5", label: "минут · өдөр бүр оролдов" },
    ],
    insight:
      "Жолоо урвуу эргэдэг дугуйг хүүхэд том хүнээс хэд дахин хурдан эзэмшив.",
>>>>>>> Stashed changes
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
    idea: "Хүүхэд сониуч зангаараа гар утасны үйлдлүүдийг туршиж, аажмаар ашиглаж сурдаг.",
    chips: [
      { icon: MousePointerClick, text: "Дарж үзэх" },
      { icon: Users, text: "Бусдыг дуурайх" },
      { icon: Lightbulb, text: "Өөрөө сурах" },
    ],
    example: "Бага насны хүүхэд бичиг үсэг мэдэхгүй ч утаснаасаа дуртай тоглоом, хүүхэлдэйн киногоо өөрөө олж чаддаг.",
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
    title: `${mark("Таблет")} ашиглаж сурсан хүүхдүүд`,
    stats: [
      { icon: Timer, num: "4 минут", label: "Таблетыг асаасан хугацаа" },
      { icon: LayoutGrid, num: "47 апп", label: "Нэг хүүхдийн өдөрт ашигласан апп" },
      { icon: Lightbulb, num: "5 сар", label: "Android системийг өөрчлөх хүртэлх хугацаа" },
    ],
<<<<<<< Updated upstream
    insight: "Бичиг үсэг мэддэггүй хүүхдүүд таблетыг өөрсдөө асааж, сониуч зан, оролдлогоороо ашиглаж сурсан байна.",
=======
    insight:
      "Бичиг үсэггүй хүүхдүүд хэнээр ч заалгалгүй бүгдийг өөрсдөө олсон.",
>>>>>>> Stashed changes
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
      { icon: Blocks, text: "Барьж үзэх" },
      { icon: Layers, text: "Нурах" },
      { icon: TrendingUp, text: "Илүү сайн барих" },
    ],
    example: "Хүүхэд тоглоомоороо цамхаг барихад нурж унавал дараагийн удаа илүү бат бөх барихыг хичээдэг.",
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
    title: `${mark("Алхаж")} сурах явц`,
    stats: [
      { icon: RotateCcw, num: "17", label: "Цагт унах тоо" },
      { icon: Footprints, num: "2,368", label: "Цагт хийх алхам" },
      { icon: TrendingUp, num: "14,000", label: "Өдөрт хийх алхам" },
    ],
    insight: "Унах нь бүтэлгүйтэл биш — алхаж сурах арга.",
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
    title: `Өөрийн ${mark("гэрээ")} таних`,
    idea: "Хүүхэд өсөж хөгжих явцдаа өөрийн гэр, гэр бүлийнхэн болон танил орчноо ялгаж таньдаг.",
    chips: [
      { icon: House, text: "Гэрээ таних" },
      { icon: Map, text: "Замаа санах" },
      { icon: Users, text: "Гэр бүлийнхнээ таних" },
    ],
    example: "Хүүхэд олон хүний дундаас гэр бүлийнхнээ, олон байшингийн дундаас өөрийн гэрийг ялгаж таньдаг.",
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
    insight:
      "Сару Бриерли бага насны дурсамжаараа Google Earth-ээс гэрээ олсон.",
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
    sub: " ",
  },
];
