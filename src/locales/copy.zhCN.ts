import type { SectionCopy } from './types'

const zhCN: SectionCopy = {
  nav: {
    hotels: '酒店',
    activities: '活动',
    flights: '航班',
    cars: '租车',
    packages: '套餐',
    summer: '夏季',
    tonightsCta: '今晚优惠',
  },
  hero: {
    eyebrow: '尾单 · 超值优惠 · 极光季',
    h1Line1Italic: '拉普兰特价',
    h1Line1Bold: '',
    h1Line2: '尾单优惠。',
    lead:
      '临时空出的酒店客房、未售完的哈士奇雪橇和雪地摩托名额、便宜的套餐和空置小屋，全在一处。一键直达合作伙伴的当前价格。',
    primary: '今晚酒店特惠',
    secondary: '平价极光团',
    eyebrowSummer: '尾单 · 超值优惠 · 极昼',
    leadSummer:
      '一年中最便宜的季节：极昼小屋低于冬季价格，活动名额充足，罗瓦涅米航班与夏季租车。一键直达合作伙伴的当前价格。',
    secondarySummer: '极昼特惠',
    secondaryTo: '/activities',
    secondaryToSummer: '/summer',
  },
  heroToday: {
    title: '去趟拉普兰，今天要花多少钱？',
    lead: '机票、木屋、今晚住处和机场租车，选一项即可查看今天的信息。',
    listLabel: '今天拉普兰之旅的各项',
    flight: '罗瓦涅米航班',
    cabin: '木屋',
    tonight: '今晚酒店',
    car: '租车',
    cabinCount: '{n}栋木屋',
    photo: '照片',
    photoAlt: '库萨莫米吕科斯基急流白雪覆盖的河岸和老磨坊',
    soonFare: '未来14天内出发的航班',
    tonightStay: '今天入住，明天退房',
    tonightPrice: '空房和价格见 {partner}',
    tonightCta: '查看今晚价格',
    carPickup: '在机场取车。日期在 DiscoverCars 上选择，那里会显示可预订的车辆和价格。',
    others: '其他选项',
    empty: '暂时无法读取今天的价格。',
    emptyCta: '在合作伙伴网站查看拉普兰酒店',
  },
  sections: {
    pickEyebrow: '编辑精选',
    pickTitle: '为即将到来的季节精心挑选。',
    pickLead:
      '值得推荐给朋友的去处。',
    pickCta: '所有酒店',

    categoriesEyebrow: '按类别浏览',
    categoriesTitle: '找到您心仪的拉普兰优惠。',

    lastMinEyebrow: '临时窗口',
    lastMinTitle: '未来两周内出发？',
    lastMinLead:
      '常有临时空位的小木屋、哈士奇名额和极光之旅。合作伙伴的实时空房，每次点击都会刷新。',

    summerEyebrow: '午夜阳光 · 6月6日 – 7月7日',
    summerTitle: '拉普兰的夏天是被忽视的优惠。',
    summerLead:
      '32天太阳不落。湖边小屋仅为12月价格的几分之一。徒步高峰在8月底，空气清新、没有蚊虫、秋色金黄。',
    summerCta: '浏览夏季',

    everythingEyebrow: '全部',
    everythingTitle: '今日目录。',
  },
  tiles: [
    { label: '酒店与小木屋', hint: '玻璃穹顶 · 雪道旁 · 荒野旅馆' },
    { label: '活动', hint: '哈士奇 · 极光 · 雪地摩托 · 驯鹿' },
    { label: '航班', hint: '赫尔辛基至罗瓦涅米 · 基蒂莱 · 伊瓦洛 · 库萨莫' },
    { label: '租车', hint: '4WD · 钉胎 · 机场取车' },
    { label: '套餐', hint: '极光一周 · 家庭出游 · 周末小旅行' },
    { label: '夏季', hint: '午夜阳光 · 徒步 · 湖边小屋' },
  ],
  card: {
    livePrices: '预订平台',
    seeDeals: '查看优惠',
    browse: '查看',
    flags: {
      'last-minute': '最后一刻',
      'end-of-season': '季末',
      summer: '午夜阳光',
      package: '多日',
      'editor-pick': '编辑精选',
    },
  },
  trust: [
    {
      title: '诚实的精选',
      body: '合作伙伴的实时价格。从不编造折扣百分比或虚假倒计时。',
    },
    {
      title: '由当地人审阅',
      body: '由在芬兰拉普兰生活、旅行和写作的人精心挑选。',
    },
    {
      title: '#LaplandVibes 网络成员',
      body: '27+ 姊妹网站。一个生态系统，一个权威信息源。',
    },
  ],
  newsletter: {
    kicker: '#LaplandVibes 电子报',
    titleItalic: '及时了解',
    titleRest: '新的发布信息。',
    lead:
      '我们告诉您木屋和客房什么时候更便宜。有消息时我们才写信。',
    benefits: [
      {
        title: '合作伙伴的真实价格',
        body: '点击瞬间获取实时价格。绝无编造的折扣百分比。',
      },
      {
        title: '临时降价',
        body: '低于底价的小木屋之夜、即将售完的滑雪周、淡季的哈士奇时段。',
      },
      {
        title: '夏季与午夜阳光',
        body: '从6月6日起的32天窗口期，不同季节，不同信息。',
      },
      {
        title: '仅在值得分享时',
        body: '精选汇总，不刷屏。每封邮件都附退订链接。',
      },
    ],
    placeholder: '您的电子邮箱',
    cta: '加入名单',
    sending: '发送中…',
    okTitle: '请确认您的订阅。',
    okBody: '我们给您发了一封邮件。请打开它并点击链接。',
    fineprint: '您可以随时退订。',
    error: '目前无法订阅。请稍后再试。',
  },
  hotelsPage: {
    eyebrow: '酒店与小木屋',
    h1Italic: '拉普兰酒店',
    h1: '今晚的实时价格。',
    sub:
      '极光带下的玻璃穹顶、莱维雪道旁的酒店、于拉斯的荒野旅舍、罗瓦涅米的家庭酒店。实时比较今晚的房价。',
    seoTitle: "拉普兰近期空房｜酒店与木屋",
    seoDesc:
      "芬兰拉普兰的酒店和木屋主人在这里直接发布因取消预订等原因空出的日期。您直接向住宿方预订，无需通过我们。",
    bottomTitle: '没找到您的目的地？',
    bottomLead: '直接在 Trip.com 上搜索任何拉普兰小镇。',
    bottomCta: '浏览全部拉普兰酒店 →',
  },
  activitiesPage: {
    eyebrow: '活动',
    h1Italic: '拉普兰活动',
    h1: '实时空位。',
    sub:
      '哈士奇雪橇、追极光、摩托雪橇远征、驯鹿农场访问、冰钓。GetYourGuide 上的真实空位，没有虚假计时器，也没有编造的折扣。',
    seoTitle: "拉普兰活动近期余位｜出发时间与价格",
    seoDesc:
      "芬兰拉普兰当地行程目前的余位。预订前可以看到出发时间、时长和价格，信息直接来自各家运营方的预订日历。",
    bottomTitle: '浏览拉普兰完整活动目录',
    bottomLead: 'GetYourGuide 上有900多种当日游、徒步和多日冒险。',
    bottomCta: '所有拉普兰活动 →',
  },
  flightsPage: {
    introTitle: '飞到哪个机场？',
    introP1: '请按您过夜的地方选择机场。如果住在城里，就飞到罗瓦涅米。离莱维和于拉斯最近的是基蒂莱，离萨利色尔卡和伊纳里最近的是伊瓦洛，离鲁卡最近的是库萨莫。',
    introP2: '飞错机场的便宜航班可能意味着两小时的车程。买票之前，请先查看到酒店的距离。',
    eyebrow: '航班',
    h1Italic: '飞往拉普兰',
    h1: 'Trip.com 实时机票。',
    sub:
      '选择机场，就能看到从赫尔辛基出发的航班和 Trip.com 上的价格。',
    seoTitle: '飞往拉普兰航班，Trip.com 赫尔辛基出发实时优惠',
    seoDesc:
      'Trip.com 上的实时机票价格：赫尔辛基至罗瓦涅米、基蒂莱、伊瓦洛、库萨莫（鲁卡）和凯米。芬兰航空与挪威航空直飞，已预填，随时可订。',
    bottomTitle: '您是从芬兰之外出发吗？',
    bottomLead: '在 Trip.com 上搜索从您所在城市出发的航班。',
    bottomCta: '打开 Trip.com 机票搜索 →',
  },
  carsPage: {
    introTitle: '您需要什么样的车？',
    introP1: '走主要公路，小型车就够了。如果要开上没有除雪的木屋小路，四驱会有帮助。冬天车上必须装有冬季轮胎。请在预订信息中确认。',
    introP2: '您可以在罗瓦涅米、基蒂莱、伊瓦洛或库萨莫取车。通常也可以在另一个机场还车，但要另外付费。',
    eyebrow: '租车',
    h1Italic: '冬季准备就绪的车辆',
    h1: '合作伙伴的实时价格。',
    sub:
      '选择机场，在 DiscoverCars 上比较汽车。',
    seoTitle: '拉普兰租车优惠，钉胎、4WD、机场取车',
    seoDesc:
      '在 DiscoverCars 上比较罗瓦涅米、基蒂莱、伊瓦洛和库萨莫（鲁卡）机场的租车，查看您所选日期的价格。冬季驾驶专用钉胎。钉胎合法使用期为 11 月 1 日 – 3 月 31 日（可延长）。',
    bottomTitle: '想在别的地方还车吗？',
    bottomLead: '在搜索中选择另一个还车地点。可能会产生还车费，所以预订前请先看价格。',
    bottomCta: '打开 DiscoverCars →',
  },
  packagesPage: {
    introTitle: '自己安排行程',
    introP1: '我们不出售现成的套餐。航班、住宿和行程分别预订。这样您能看到每一项的价格。',
    introP2: '四到七晚是合适的长度。您有时间参加两三个行程，还有好几个晚上可以等极光。请先订住宿，再按住宿订航班。',
    eyebrow: '套餐',
    h1Italic: '自由组合您的',
    h1: '拉普兰之旅。',
    sub:
      '选择住宿、航班和行程。每一项都直接向合作方预订。',
    seoTitle: '拉普兰套餐优惠，极光一周、家庭出游、周末小旅行',
    seoDesc:
      '多日拉普兰行程灵感：萨利色尔卡的极光一周、罗瓦涅米的家庭出游、周末小旅行。各项目分别按合作伙伴的实时价格预订。',
    curatedTitle: '旅行灵感',
    pairTitle: '为旅行添加更多',
    pairLead: '许多人在4–7晚的旅行中预订这些。',
  },
  summerPage: {
    introTitle: '为什么夏天来？',
    introP1: '在北极圈，从6月6日到7月7日太阳不落。您可以晚上九点出门散步，回来时天还亮着。空着的木屋比冬天多。',
    introP2: '8月底蚊子很少，9月初有秋色。6月和7月请带上眼罩。',
    eyebrow: '午夜阳光 · 6月6日 – 7月7日',
    h1Italic: '拉普兰的夏天',
    h1: '意味着午夜太阳。',
    sub:
      '太阳不落。可以徒步、游泳和划船。',
    seoTitle: '拉普兰夏季：午夜太阳住宿与徒步',
    seoDesc:
      '在北极圈，32天太阳不落（6月6日至7月7日）。午夜太阳之旅、帕拉斯-于莱斯山徒步和湖畔木屋。',
    offersTitle: '夏季住宿和行程',
    offersFallback: '还没有夏季信息。',
    reasonsTitle: '夏天来的三个理由',
    reasons: [
      {
        title: '木屋有空房',
        body: '滑雪场关闭，所以游客较少。',
      },
      {
        title: '步道上人不多',
        body: '您可以在冬天滑雪的那些山上徒步。',
      },
      {
        title: '夜里也很亮',
        body: '您可以在午夜徒步，在夜里游泳。',
      },
    ],
    cta: '寻找夏季一周 →',
  },
  // Live sections (2026-09-10): flights, cabins, cars, GYG widget, tonight strip.
  live: {
    "flights": {
      "eyebrow": "赫尔辛基出发航班",
      "title": "现在飞往拉普兰最便宜的航班",
      "lead": "飞往拉普兰各机场的最低票价，以及未来14天内最便宜的航班。打开任意一行即可看到对应票价。",
      "soon": "未来14天",
      "anyDate": "最便宜日期",
      "oneWay": "单程",
      "roundTrip": "往返",
      "from": "起",
      "checked": "票价核对时间 {time}",
      "all": "查看全部机票优惠"
    },
    "cabins": {
      "eyebrow": "Lomarengas · 每日更新",
      "title": "拉普兰和鲁卡的木屋",
      "lead": "列维、于莱斯、萨利色尔卡等拉普兰各地以及鲁卡的木屋。打开木屋即可在Lomarengas查看空闲日期和您所选日期的价格。",
      "weekFrom": "每周",
      "guests": "人",
      "lastMinute": "拉普兰最后一刻木屋",
      "lastMinuteLead": "Lomarengas对几天内入住的空档提供折扣。此链接会打开拉普兰的该筛选条件。",
      "view": "查看木屋",
      "updated": "数据更新于 {date}",
      "perWeek": "/周",
      "bedrooms": "间卧室",
      "starsLabel": "Lomarengas品质",
      "priceAt": "价格见Lomarengas",
      "sortSmall": "从小到大",
      "sortLarge": "从大到小",
      "colSmall": "从小到大",
      "colLarge": "从大到小"
    },
    "cars": {
      "titleGuide": "哪款车适合您的拉普兰之旅？",
      "lead": "选择机场和车型大小。可租的车和价格在 DiscoverCars 上查看。",
      "priceAt": "价格见 DiscoverCars",
      "orSimilar": "或同级",
      "classNames": [
        "小型",
        "经济型",
        "紧凑型",
        "中型",
        "旅行车",
        "SUV"
      ],
      "uses": [
        "两人城市代步",
        "轻装出行的情侣",
        "稳妥的全能之选",
        "长途更舒适",
        "放得下雪板和装备",
        "冬季路况与家庭"
      ],
      "airport": "机场",
      "seats": "座"
    },
    "activities": {
      "eyebrow": "GetYourGuide · 实时可订",
      "title": "仍可预订的行程",
      "lead": "价格和空位直接来自GetYourGuide。大多数行程可在出发前24小时免费取消。",
      "browse": "在GetYourGuide查看全部拉普兰行程"
    },
    "topViewed": {
      "eyebrow": "LaplandVibes读者 · 截至{date}",
      "title": "读者浏览最多的行程",
      "lead": "这些是过去{days}天里LaplandVibes各网站读者点击最多的GetYourGuide行程。入选依据是我们自己的点击统计。价格、评价和可订日期直接来自GetYourGuide。"
    },
    "tonight": {
      "eyebrow": "今晚",
      "title": "今晚住在",
      "lead": "每个按钮都会打开合作伙伴今晚的搜索，因此看到的都是仍有空房的住宿。",
      "places": [
        "列维",
        "罗瓦涅米",
        "萨利色尔卡",
        "于莱斯",
        "鲁卡",
        "伊纳里"
      ],
      "cropped": "已裁剪"
    },
    "sheet": {
      "kicker": "航班 · 酒店 · 木屋 · 租车",
      "h2": "今日拉普兰",
      "lead": "在此页面可以查看航班、房间、木屋和租车。每一行都能直接打开对应信息。",
      "note": "价格可能变动。您支付的是合作方网站上显示的价格。照片来自 Lomarengas，机票价格来自 Travelpayouts。"
    },
    "list": {
      "sortBy": "排序",
      "sortPrice": "价格",
      "sortDate": "日期",
      "sortStars": "星级",
      "colCheapest": "最便宜优先",
      "colSoonest": "最近出发优先",
      "colBestStars": "评分最高优先",
      "showAll": "显示全部 {n} 项",
      "openFare": "打开此票价",
      "openSearch": "打开此搜索",
      "seenAt": "{source}，读取于 {d}",
      "photoCredit": "照片：{source}",
      "empty": "目前没有可显示的内容。"
    },
    "chart": {
      "h2": "飞往拉普兰的航班什么时候最便宜？",
      "lead": "您可以看到三个月内每天从赫尔辛基出发的最便宜航班。价格读取于{d}。",
      "cheapest": "最便宜的一天 {d}：{p}",
      "priciest": "最贵的一天 {d}：{p}",
      "empty": "这个机场还没有价格。",
      "note": "如果某一天没有柱，说明我们没有找到价格。航班上仍可能有座位。",
      "airport": "机场",
      "single": "{m}：缓存中只有一个出发日有票价（{d}：{p}）。"
    }
  },
  faq: {
    eyebrow: '实用提示',
    title: '拉普兰优惠，常见问题解答。',
    lead: '关于何时出行、何时预订以及可以期待什么的诚实解答。没有虚构价格，没有虚假的紧迫感。',
    items: [
      {
        q: '什么时候去拉普兰最便宜？',
        a: '春末和夏季（大约5月至8月）最为清静，也最实惠。极光季已经结束，滑雪场也已关闭，2月里一房难求的湖畔小屋如今空置。在冬季之内，平季（3月中旬至4月中旬）比圣诞和2月假期高峰便宜，同时仍有充足的积雪和更长的白昼。',
      },
      {
        q: '拉普兰行程应提前多久预订？',
        a: '这取决于季节。圣诞和新年最为紧张：玻璃冰屋和圣诞老人村的家庭房通常在8月底前就订满。极光季（大约11月至3月）相对从容，但热门的周末很早就会订满。春、夏、秋季很少需要提前数月。从赫尔辛基出发的航班通常提前几周预订最便宜，避开圣诞、复活节和2月假期高峰即可。',
      },
      {
        q: '拉普兰的临时优惠值得吗？',
        a: '在少数高峰时段之外，往往值得。当小屋、哈士奇名额或极光之旅在临近日期仍有未售出的空位时，合作伙伴会以实时价格放出，而极光和哈士奇之旅通常在出发前约24小时仍接受预订。例外是圣诞、新年、复活节和2月学校假期，此时需求旺盛，再等也很难等到更低的价格。',
      },
      {
        q: '典型的拉普兰套餐包含什么？',
        a: '因运营商而异，因此请务必查看所含内容。常见的套餐将几晚住宿与一到两项活动相结合，哈士奇雪橇、极光之旅或雪地摩托之旅，有时还包含机场接送。在 LaplandDeals，我们不出售固定套餐：我们精选各项要素（航班、住宿、活动、租车），由您按合作伙伴的实时价格分别预订，没有中介费。',
      },
      {
        q: '如何找到真正的拉普兰折扣？',
        a: '将合作伙伴的实时价格与酒店或运营商的常规价格进行比较，而不是轻信醒目的折扣百分比。在平季或夏季出行，住在最热闹的度假区稍外围，并通过可信平台直接预订活动。LaplandDeals 上的每个价格都直接链接到合作伙伴的当前价格，我们绝不编造百分比，也不显示虚假的倒计时。',
      },
    ],
  },
  related: {
    eyebrow: '接下来去哪',
    title: '#LaplandVibes 网络的更多站点。',
    lead: '深入拉普兰旅行某一方面的姊妹网站。每个都会在新标签页中打开。',
    links: [
      { anchor: '酒店优惠与套餐', blurb: '遍布芬兰拉普兰的玻璃冰屋、极光套房和家庭度假村。' },
      { anchor: '活动与雪橇之旅优惠', blurb: '哈士奇雪橇、极光之旅、雪地摩托和驯鹿农场，实时显示空位。' },
      { anchor: '全包式行程套餐', blurb: '将住宿、接送和活动串联起来的多日导览行程。' },
    ],
  },
};

// ─────────────────────────────────────────────────────────────────────────────
// KOREAN (한국어, 정중체)
// ─────────────────────────────────────────────────────────────────────────────

export default zhCN
