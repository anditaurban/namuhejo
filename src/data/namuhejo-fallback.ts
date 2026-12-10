import type { LandingData } from "@/types/landing";

/**
 * Data fallback lokal yang bersumber 100% dari compro NH.pdf.
 * Dipakai otomatis ketika CMS REST API terpisah belum aktif atau tidak terjangkau.
 */
export const FALLBACK_LANDING_DATA: LandingData = {
  site: {
    brand_name: "Namu Hejo Glamping Riverside",
    tagline:
      "Unleashed New Memorable Adventure With Your Beloved One at Namu Hejo.",
    about_paragraphs: [
      "Namu Hejo Glamping Riverside adalah destinasi glamping premium di Pangalengan, Bandung, yang menggabungkan keindahan alam dengan kenyamanan modern. Terletak di tepi sungai yang menenangkan, setiap unit dilengkapi tempat tidur untuk 4 orang, kamar mandi pribadi, dan area api unggun untuk menciptakan pengalaman menginap yang hangat dan berkesan.",
      "Lokasi strategis kami di Pangalengan dengan udara segar dan panorama pegunungan cocok untuk keluarga, komunitas, maupun perusahaan yang mencari tempat berlibur atau team building. Dengan fasilitas lengkap dan komitmen pada keberlanjutan, Namu Hejo menghadirkan pengalaman wisata alam yang nyaman.",
    ],
    vision:
      "Menjadi destinasi glamping terkemuka di Indonesia yang menginspirasi keseimbangan antara kemewahan, keindahan alam, dan pengalaman yang mendalam bagi keluarga, komunitas, serta perusahaan.",
    missions: [
      {
        id: "akomodasi-nyaman",
        title: "Akomodasi Nyaman",
        description:
          "Menyediakan fasilitas glamping yang nyaman di tengah suasana adventure yang dekat dengan alam.",
      },
      {
        id: "pelayanan-ramah",
        title: "Pelayanan Ramah & Profesional",
        description:
          "Tim kami siap memberikan pelayanan terbaik dengan sikap ramah dan profesional demi kepuasan setiap tamu.",
      },
      {
        id: "rekreasi-edukasi",
        title: "Aktivitas Rekreasi & Edukasi",
        description:
          "Menyediakan kegiatan outdoor yang mempromosikan kebersamaan, pengembangan diri, dan kesadaran lingkungan.",
      },
      {
        id: "operasi-berkelanjutan",
        title: "Operasi Berkelanjutan",
        description:
          "Berkomitmen menjaga kelestarian lingkungan melalui pengelolaan yang bertanggung jawab dan upaya konservasi.",
      },
    ],
    highlights: [
      {
        id: "lokasi-strategis",
        title: "Lokasi Strategis",
        description:
          "Berada di kawasan Pangalengan yang sejuk, dengan pemandangan sungai, hutan, dan pegunungan yang menenangkan.",
        icon: "map-pin",
      },
      {
        id: "menyatu-dengan-alam",
        title: "Konsep Menyatu dengan Alam",
        description:
          "Menawarkan pengalaman menginap yang mengharmoniskan kenyamanan modern dengan keindahan alam sekitar.",
        icon: "trees",
      },
      {
        id: "fasilitas-lengkap",
        title: "Fasilitas Lengkap",
        description:
          "Mulai dari akomodasi glamping, aktivitas outdoor, kuliner, hingga ruang serbaguna untuk kebutuhan tamu.",
        icon: "sparkles",
      },
    ],
    contact: {
      address:
        "Pulosari, Kec. Pangalengan, Kabupaten Bandung, Jawa Barat 40378",
      email: "namuhejo.marketing@gmail.com",
      whatsapp: "6287817342068",
      instagram_handle: "namuhejo",
      instagram_url: "https://instagram.com/namuhejo",
      website_url: "https://page.namuhejo.id/",
      maps_url:
        "https://www.google.com/maps/search/?api=1&query=Namu+Hejo+Glamping+Riverside+Pulosari+Pangalengan+Bandung",
      latitude: null,
      longitude: null,
    },
  },
  glamping: {
    title: "Glamping & Fasilitas Dalam",
    subtitle:
      "Tenda tepi sungai berkapasitas 4 orang dengan deck kayu pribadi, kamar mandi dalam, dan api unggun eksklusif.",
    capacity_per_unit: 4,
    bed_configuration: "2 Queen Bed",
    price_display: null,
    facilities: [
      { id: "kamar-mandi", label: "Kamar Mandi Pribadi", icon: "bath" },
      { id: "water-heater", label: "Water Heater", icon: "flame" },
      { id: "mineral-water", label: "Mineral Water", icon: "droplets" },
      { id: "queen-bed", label: "2 Queen Bed", icon: "bed-double" },
      { id: "meja-kursi", label: "Meja & Kursi Lesehan", icon: "armchair" },
      { id: "selimut", label: "Selimut Hangat", icon: "layers" },
      { id: "listrik", label: "Listrik (Stop Kontak)", icon: "plug" },
      { id: "sarapan", label: "Sarapan untuk 4 Pax", icon: "utensils" },
      { id: "api-unggun", label: "Private Api Unggun", icon: "campfire" },
      { id: "wifi", label: "WiFi", icon: "wifi" },
    ],
    media: [
      {
        id: "tent-riverside",
        url: "/images/glamping/tent-riverside.webp",
        alt: "Deretan tenda glamping Namu Hejo di tepi sungai Pangalengan dengan pagar bambu dan pepohonan pinus",
        width: 1100,
        height: 807,
      },
      {
        id: "tent-front",
        url: "/images/glamping/tent-front.webp",
        alt: "Tampak depan bagian dalam tenda glamping Namu Hejo dengan lampu gantung rotan, meja kayu, dan kursi santai",
        width: 738,
        height: 976,
      },
      {
        id: "tent-bed",
        url: "/images/glamping/tent-bed.webp",
        alt: "Tempat tidur Queen Bed nyaman dengan selimut di dalam unit glamping Namu Hejo",
        width: 445,
        height: 263,
      },
      {
        id: "tent-deck",
        url: "/images/glamping/tent-deck.webp",
        alt: "Area meja dan kursi rotan santai di dalam tenda glamping",
        width: 446,
        height: 263,
      },
      {
        id: "tent-amenities",
        url: "/images/glamping/tent-amenities.webp",
        alt: "Perlengkapan teko listrik, cangkir, air mineral, kipas, dan lampu tidur di dalam tenda",
        width: 444,
        height: 262,
      },
      {
        id: "tent-bathroom",
        url: "/images/glamping/tent-bathroom.webp",
        alt: "Kamar mandi pribadi bersih dengan wastafel dan cermin di dalam unit glamping",
        width: 445,
        height: 543,
      },
      {
        id: "campfire",
        url: "/images/glamping/campfire.webp",
        alt: "Suasana hangat tamu menikmati private api unggun di malam hari di Namu Hejo",
        width: 540,
        height: 540,
      },
    ],
  },
  service_categories: [
    {
      id: "outdoor-activity",
      code: "B",
      title: "Outdoor Activity",
      subtitle: "Pacu adrenalin menyusuri sungai dan jalur hutan Pangalengan.",
      items: [
        {
          id: "rafting",
          slug: "rafting",
          title: "Rafting",
          category_code: "B",
          bento_span: "2x2",
          summary:
            "Arung jeram langsung di aliran sungai samping kawasan glamping dengan perlengkapan keselamatan lengkap.",
          price_display: null,
          is_featured: true,
          media: [
            {
              id: "rafting-1",
              url: "/images/outdoor/rafting.webp",
              alt: "Rombongan tamu menikmati aktivitas rafting di aliran sungai berbatu Pangalengan",
              width: 577,
              height: 368,
            },
            {
              id: "rafting-2",
              url: "/images/outdoor/rafting-alt.webp",
              alt: "Keseruan peserta rafting memakai helm dan pelampung",
              width: 498,
              height: 583,
            },
          ],
        },
        {
          id: "atv",
          slug: "atv",
          title: "ATV",
          category_code: "B",
          bento_span: "2x1",
          summary:
            "Jelajah jalur perkebunan dan perbukitan sejuk Pangalengan mengendarai ATV bersama keluarga atau rekan.",
          price_display: null,
          is_featured: true,
          media: [
            {
              id: "atv-1",
              url: "/images/outdoor/atv.webp",
              alt: "Tamu mengendarai ATV melewati jalur hijau perbukitan Pangalengan",
              width: 900,
              height: 500,
            },
          ],
        },
        {
          id: "paintball",
          slug: "paintball",
          title: "Paintball",
          category_code: "B",
          bento_span: "1x1",
          summary:
            "Simulasi strategi tim seru di arena hutan pinus lengkap dengan perlengkapan pelindung.",
          price_display: null,
          is_featured: false,
          media: [
            {
              id: "paintball-1",
              url: "/images/outdoor/paintball.webp",
              alt: "Tim peserta paintball bersiap dengan rompi dan masker di hutan pinus",
              width: 449,
              height: 506,
            },
          ],
        },
        {
          id: "offroad",
          slug: "offroad",
          title: "Offroad",
          category_code: "B",
          bento_span: "1x1",
          summary:
            "Petualangan kendaraan 4x4 menembus jalur tanah dan pepohonan rimbun Pangalengan.",
          price_display: null,
          is_featured: false,
          media: [
            {
              id: "offroad-1",
              url: "/images/outdoor/offroad.webp",
              alt: "Kendaraan offroad melintasi jalur berlumpur di tengah hutan hijau",
              width: 450,
              height: 508,
            },
          ],
        },
      ],
    },
    {
      id: "gathering-activity",
      code: "C",
      title: "Gathering Activity",
      subtitle:
        "Program kebersamaan untuk acara komunitas, reuni, dan corporate outing.",
      items: [
        {
          id: "bubble-party",
          slug: "bubble-party",
          title: "Bubble Party",
          category_code: "C",
          bento_span: "2x1",
          summary:
            "Sesi pesta busa outdoor yang meriah dan penuh tawa untuk rombongan sekolah, komunitas, maupun kantor.",
          price_display: null,
          is_featured: true,
          media: [
            {
              id: "bubble-1",
              url: "/images/gathering/bubble-party.webp",
              alt: "Peserta rombongan bermain dan berfoto ceria di tengah Bubble Party outdoor",
              width: 1100,
              height: 623,
            },
          ],
        },
        {
          id: "live-music",
          slug: "live-music",
          title: "Live Music",
          category_code: "C",
          bento_span: "1x1",
          summary:
            "Hiburan musik akustik dan panggung malam hangat untuk menemani makan malam dan acara keakraban.",
          price_display: null,
          is_featured: false,
          media: [
            {
              id: "music-1",
              url: "/images/gathering/live-music.webp",
              alt: "Penampilan band Live Music di area panggung semi-outdoor Namu Hejo pada malam hari",
              width: 449,
              height: 508,
            },
          ],
        },
        {
          id: "team-building",
          slug: "team-building",
          title: "Team Building",
          category_code: "C",
          bento_span: "1x1",
          summary:
            "Rangkaian permainan kolaborasi dan penguatan kekompakan tim di lapangan terbuka bernuansa pinus.",
          price_display: null,
          is_featured: true,
          media: [
            {
              id: "team-1",
              url: "/images/gathering/team-building.webp",
              alt: "Peserta corporate gathering mengikuti permainan Team Building di tengah hutan pinus",
              width: 682,
              height: 508,
            },
          ],
        },
      ],
    },
    {
      id: "food-and-beverage",
      code: "D",
      title: "Food & Beverage",
      subtitle:
        "Pilihan hidangan hangat khas pegunungan untuk keluarga maupun rombongan besar.",
      items: [
        {
          id: "bbq-package",
          slug: "bbq-package",
          title: "BBQ Package",
          category_code: "D",
          bento_span: "2x1",
          summary:
            "Paket panggangan malam yang dinikmati hangat di tepi sungai bersama suasana api unggun.",
          price_display: null,
          is_featured: true,
          media: [
            {
              id: "bbq-1",
              url: "/images/fnb/bbq-package.webp",
              alt: "Hidangan BBQ Package di atas panggangan dengan latar api unggun malam",
              width: 682,
              height: 424,
            },
          ],
        },
        {
          id: "kambing-guling",
          slug: "kambing-guling",
          title: "Kambing Guling",
          category_code: "D",
          bento_span: "1x1",
          summary:
            "Sajian spesial untuk acara gathering perusahaan, perayaan keluarga besar, dan malam keakraban.",
          price_display: null,
          is_featured: false,
          media: [
            {
              id: "kambing-1",
              url: "/images/fnb/kambing-guling.webp",
              alt: "Hidangan Kambing Guling yang sedang dipanggang untuk acara gathering",
              width: 683,
              height: 424,
            },
          ],
        },
        {
          id: "liwet-prasmanan",
          slug: "liwet-prasmanan",
          title: "Liwet Prasmanan",
          category_code: "D",
          bento_span: "1x1",
          summary:
            "Sajian nasi liwet tradisional lengkap dengan lauk-pauk nusantara dalam format prasmanan.",
          price_display: null,
          is_featured: false,
          media: [
            {
              id: "liwet-1",
              url: "/images/fnb/liwet-prasmanan.webp",
              alt: "Meja sajian Liwet Prasmanan lengkap dengan berbagai lauk hangat",
              width: 683,
              height: 423,
            },
          ],
        },
        {
          id: "coffee-break",
          slug: "coffee-break",
          title: "Coffee Break & Snack Box",
          category_code: "D",
          bento_span: "2x1",
          summary:
            "Minuman hangat dan aneka kudapan tradisional untuk sela rapat, workshop, atau kegiatan outdoor.",
          price_display: null,
          is_featured: false,
          media: [
            {
              id: "coffee-1",
              url: "/images/fnb/coffee-break.webp",
              alt: "Sajian Coffee Break berupa teh, kopi hangat, dan kudapan tradisional",
              width: 681,
              height: 424,
            },
          ],
        },
      ],
    },
    {
      id: "public-facilities",
      code: "E",
      title: "Fasilitas Umum",
      subtitle:
        "Area penunjang lengkap untuk kenyamanan ibadah, bersantai, hingga acara rombongan.",
      items: [
        {
          id: "lapangan-hijau",
          slug: "lapangan-hijau",
          title: "Lapangan Hijau",
          category_code: "E",
          bento_span: "2x1",
          summary:
            "Area rumput hijau semi-kanopi lengkap dengan meja dan kursi untuk acara gathering maupun briefing.",
          price_display: null,
          is_featured: true,
          media: [
            {
              id: "lapangan-1",
              url: "/images/facilities/lapangan-hijau.webp",
              alt: "Lapangan Hijau berkanopi transparan dengan deretan meja kayu dan kursi di Namu Hejo",
              width: 1100,
              height: 556,
            },
          ],
        },
        {
          id: "kedai-enha",
          slug: "kedai-enha",
          title: "Kedai Enha",
          category_code: "E",
          bento_span: "1x1",
          summary:
            "Kedai kayu hangat di area camp untuk memesan kopi, minuman segar, dan camilan santai.",
          price_display: null,
          is_featured: false,
          media: [
            {
              id: "kedai-1",
              url: "/images/facilities/kedai-enha.webp",
              alt: "Konter kayu Kedai Enha bernuansa alami di area Namu Hejo",
              width: 449,
              height: 508,
            },
          ],
        },
        {
          id: "gazebo",
          slug: "gazebo",
          title: "Gazebo",
          category_code: "E",
          bento_span: "2x1",
          summary:
            "Area bersantai dan makan semi-outdoor yang rindang dan nyaman di tengah pepohonan.",
          price_display: null,
          is_featured: false,
          media: [
            {
              id: "gazebo-1",
              url: "/images/facilities/gazebo.webp",
              alt: "Area Gazebo dan taman hijau yang teduh di Namu Hejo Glamping Riverside",
              width: 450,
              height: 507,
            },
          ],
        },
        {
          id: "mushola",
          slug: "mushola",
          title: "Mushola",
          category_code: "E",
          bento_span: "1x1",
          summary:
            "Mushola bersih dan nyaman bernuansa kayu dan bambu untuk menjaga kenyamanan ibadah tamu.",
          price_display: null,
          is_featured: false,
          media: [
            {
              id: "mushola-1",
              url: "/images/facilities/mushola.webp",
              alt: "Mushola bersih dengan karpet hijau dan aksen kayu di kawasan Namu Hejo",
              width: 678,
              height: 882,
            },
          ],
        },
      ],
    },
  ],
};
