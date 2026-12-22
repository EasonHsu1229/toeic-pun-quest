// 120 High-Frequency TOEIC Vocabulary with Kid-Friendly Taiwanese Homophonic Puns (諧音梗) & Visual Scene Icons
window.TOEIC_THEMES = [
  {
    id: 'office',
    name: '辦公室大冒險',
    en: 'Office & Work',
    icon: '🏢',
    color: '#FF9F1C',
    soft: '#FFF3DC',
    accent: '#D97706',
    desc: '行程表、會議、升遷與超神同事'
  },
  {
    id: 'travel',
    name: '機場與環遊世界',
    en: 'Travel & Airport',
    icon: '✈️',
    color: '#0EA5E9',
    soft: '#E0F2FE',
    accent: '#0369A1',
    desc: '登機、行李、旅遊手冊與紀念品'
  },
  {
    id: 'money',
    name: '小小理財購物王',
    en: 'Finance & Shopping',
    icon: '💰',
    color: '#10B981',
    soft: '#DCFCE7',
    accent: '#047857',
    desc: '預算、收據、折扣券與聰明殺價'
  },
  {
    id: 'dining',
    name: '美味餐廳探險家',
    en: 'Dining & Food',
    icon: '🍽️',
    color: '#F43F5E',
    soft: '#FFE4E6',
    accent: '#BE123C',
    desc: '飲料、大餐、免費招待與脆脆美食'
  },
  {
    id: 'talk',
    name: '溝通談判小達人',
    en: 'Meetings & Talk',
    icon: '🤝',
    color: '#8B5CF6',
    soft: '#EDE9FE',
    accent: '#6D28D9',
    desc: '確認、說服、提案與流利表達'
  },
  {
    id: 'career',
    name: '夢想職業競技場',
    en: 'Career & Interview',
    icon: '💼',
    color: '#EC4899',
    soft: '#FCE7F3',
    accent: '#BE185D',
    desc: '面試、履歷、薪水福利與可靠夥伴'
  },
  {
    id: 'tech',
    name: '科技物流快遞隊',
    en: 'Tech & Delivery',
    icon: '📦',
    color: '#14B8A6',
    soft: '#CCFBF1',
    accent: '#0F766E',
    desc: '包裹、升級、組裝與小心易碎品'
  },
  {
    id: 'life',
    name: '陽光生活與活動',
    en: 'Daily Life & Events',
    icon: '🌱',
    color: '#F97316',
    soft: '#FFEDD5',
    accent: '#C2410C',
    desc: '展覽、慶祝、健康營養與滿滿活力'
  }
];

window.TOEIC_VOCAB = [
  // ==================== 1. OFFICE (15 words) ====================
  {
    id: 1, theme: 'office', level: 1,
    word: 'schedule', phonetic: '/ˈskɛdʒuːl/', pos: 'n./v.', zh: '行程表；排定時間',
    emoji: '📅', subEmoji: '🐷',
    pun: '是給豬的',
    story: '這張滿滿的「行程表」是給豬的嗎？連睡午覺和吃點心都排好了！',
    example: 'Let us check our schedule for tomorrow.',
    exampleZh: '我們來看看明天的行程表吧。'
  },
  {
    id: 2, theme: 'office', level: 1,
    word: 'deadline', phonetic: '/ˈdɛdlaɪn/', pos: 'n.', zh: '截止期限',
    emoji: '⏰', subEmoji: '📱',
    pun: '爹的賴',
    story: '看到「爹的賴 (LINE)」傳來問作業寫完沒，就知道「截止期限」到了！',
    example: 'We must finish the report before the deadline.',
    exampleZh: '我們必須在截止期限前完成報告。'
  },
  {
    id: 3, theme: 'office', level: 1,
    word: 'colleague', phonetic: '/ˈkɑːliːɡ/', pos: 'n.', zh: '同事',
    emoji: '🧑‍💻', subEmoji: '🥤',
    pun: '靠你哥',
    story: '在辦公室最罩你的好「同事」，遇到難題大喊「靠你哥」就搞定！',
    example: 'My colleague helped me fix the presentation.',
    exampleZh: '我的同事幫我修好了簡報。'
  },
  {
    id: 4, theme: 'office', level: 2,
    word: 'agenda', phonetic: '/əˈdʒɛndə/', pos: 'n.', zh: '議程；待辦事項',
    emoji: '📋', subEmoji: '😮',
    pun: '阿真的',
    story: '開會拿出落落長的「議程」，大家驚呼：「阿真的？今天要討論這麼多！」',
    example: 'The first item on the agenda is our new plan.',
    exampleZh: '議程上的第一項是我們的新計畫。'
  },
  {
    id: 5, theme: 'office', level: 1,
    word: 'memo', phonetic: '/ˈmɛmoʊ/', pos: 'n.', zh: '備忘錄',
    emoji: '📝', subEmoji: '🐱',
    pun: '美貓',
    story: '把重要事情寫在「美貓」造型的便利貼「備忘錄」上，絕對不會忘！',
    example: 'The manager sent a memo to all staff.',
    exampleZh: '經理寄了一封備忘錄給所有員工。'
  },
  {
    id: 6, theme: 'office', level: 1,
    word: 'approve', phonetic: '/əˈpruːv/', pos: 'v.', zh: '核准；同意',
    emoji: '✅', subEmoji: '🍎',
    pun: '阿僕孵',
    story: '小恐龍問「阿僕孵」蛋可以嗎？媽媽蓋章說「核准同意」！',
    example: 'The director approved our holiday request.',
    exampleZh: '主管核准了我們的休假申請。'
  },
  {
    id: 7, theme: 'office', level: 1,
    word: 'submit', phonetic: '/səbˈmɪt/', pos: 'v.', zh: '提交；呈交',
    emoji: '📤', subEmoji: '🍯',
    pun: '撒不蜜',
    story: '作業寫完趕快「提交」，小熊開心到差點把「撒不蜜」的蜂蜜罐打翻！',
    example: 'Please submit your form by Friday.',
    exampleZh: '請在星期五之前提交你的表格。'
  },
  {
    id: 8, theme: 'office', level: 1,
    word: 'assign', phonetic: '/əˈsaɪn/', pos: 'v.', zh: '指派；分配任務',
    emoji: '🎯', subEmoji: '✍️',
    pun: '阿賽',
    story: '老師點名「阿賽」當班長，把今天的任務「指派」給他負責！',
    example: 'She will assign a new project to our team.',
    exampleZh: '她會指派一個新專案給我們團隊。'
  },
  {
    id: 9, theme: 'office', level: 1,
    word: 'promote', phonetic: '/prəˈmoʊt/', pos: 'v.', zh: '升遷；促銷推廣',
    emoji: '🚀', subEmoji: '🏍️',
    pun: '跑摩托',
    story: '工作表現超棒被「升遷」，興奮得「跑摩托」去慶祝！',
    example: 'He was promoted to team leader last month.',
    exampleZh: '他上個月被升遷為團隊組長。'
  },
  {
    id: 10, theme: 'office', level: 2,
    word: 'resign', phonetic: '/rɪˈzaɪn/', pos: 'v.', zh: '辭職',
    emoji: '👋', subEmoji: '🌅',
    pun: '日再',
    story: '決定「辭職」去環遊世界，揮手跟老闆說「日再」相見啦！',
    example: 'She decided to resign and start her own bakery.',
    exampleZh: '她決定辭職去開自己的麵包店。'
  },
  {
    id: 11, theme: 'office', level: 2,
    word: 'supervisor', phonetic: '/ˈsuːpərvaɪzər/', pos: 'n.', zh: '主管；監督者',
    emoji: '🦸', subEmoji: '👀',
    pun: '酥帕歪蛇',
    story: '像超人 (Super) 一樣戴著眼罩 (visor) 巡視辦公室的「主管」！',
    example: 'Ask your supervisor if you have any questions.',
    exampleZh: '如果你有任何問題，可以問你的主管。'
  },
  {
    id: 12, theme: 'office', level: 1,
    word: 'intern', phonetic: '/ˈɪntɜːrn/', pos: 'n.', zh: '實習生',
    emoji: '🌱', subEmoji: '🔄',
    pun: '硬吞',
    story: '剛來的「實習生」第一天超緊張，一口氣把三個便當「硬吞」下去！',
    example: 'The summer intern learned the system quickly.',
    exampleZh: '這位暑期實習生很快學會了系統。'
  },
  {
    id: 13, theme: 'office', level: 1,
    word: 'conference', phonetic: '/ˈkɑːnfərəns/', pos: 'n.', zh: '大型會議；研討會',
    emoji: '🎤', subEmoji: '🏠',
    pun: '扛份人司',
    story: '全公司一起「扛份」資料去大廳開「大型會議」！',
    example: 'The annual conference will be held in Taipei.',
    exampleZh: '年度大型會議將在台北舉辦。'
  },
  {
    id: 14, theme: 'office', level: 1,
    word: 'document', phonetic: '/ˈdɑːkjumənt/', pos: 'n.', zh: '文件；檔案',
    emoji: '📄', subEmoji: '🦆',
    pun: '大Q門',
    story: '這疊「文件」超厚，堆起來簡直像一扇「大Q門」一樣高！',
    example: 'Please sign this document at the bottom.',
    exampleZh: '請在這份文件的最下方簽名。'
  },
  {
    id: 15, theme: 'office', level: 2,
    word: 'efficient', phonetic: '/ɪˈfɪʃənt/', pos: 'adj.', zh: '有效率的',
    emoji: '⚡', subEmoji: '🐟',
    pun: '一飛神',
    story: '做事「有效率」就像「一飛神」速，五分鐘就把事情做完！',
    example: 'This new machine is much more efficient.',
    exampleZh: '這台新機器比以前有效率多了。'
  },

  // ==================== 2. TRAVEL (15 words) ====================
  {
    id: 16, theme: 'travel', level: 2,
    word: 'itinerary', phonetic: '/aɪˈtɪnəreri/', pos: 'n.', zh: '旅遊行程表',
    emoji: '🗺️', subEmoji: '⚽',
    pun: '愛踢哪裡',
    story: '出國「旅遊行程表」上面寫滿：今天「愛踢哪裡」玩到哪裡！',
    example: 'Our travel agent emailed us the full itinerary.',
    exampleZh: '旅行社把完整的旅遊行程表寄給我們了。'
  },
  {
    id: 17, theme: 'travel', level: 1,
    word: 'luggage', phonetic: '/ˈlʌɡɪdʒ/', pos: 'n.', zh: '行李',
    emoji: '🧳', subEmoji: '💪',
    pun: '拉過去',
    story: '超重的大「行李」箱，拜託大力士幫我「拉過去」托運！',
    example: 'Do not leave your luggage unattended.',
    exampleZh: '請不要讓你的行李無人看管。'
  },
  {
    id: 18, theme: 'travel', level: 2,
    word: 'brochure', phonetic: '/broʊˈʃʊr/', pos: 'n.', zh: '簡介手冊；摺頁',
    emoji: '📖', subEmoji: '🏖️',
    pun: '不落雪',
    story: '翻開熱帶海島的旅遊「手冊」，裡面保證四季「不落雪」超溫暖！',
    example: 'Pick up a free brochure at the front desk.',
    exampleZh: '可以在櫃檯拿一本免費的簡介手冊。'
  },
  {
    id: 19, theme: 'travel', level: 1,
    word: 'boarding', phonetic: '/ˈbɔːrdɪŋ/', pos: 'n.', zh: '登機；上船',
    emoji: '🎫', subEmoji: '✈️',
    pun: '波定',
    story: '拿好登機證準備「登機」，機長說「波定 (沒問題)」馬上起飛！',
    example: 'Boarding for Flight 204 begins at Gate B5.',
    exampleZh: '204號班機將在 B5 登機門開始登機。'
  },
  {
    id: 20, theme: 'travel', level: 1,
    word: 'departure', phonetic: '/dɪˈpɑːrtʃər/', pos: 'n.', zh: '出發；起飛',
    emoji: '🛫', subEmoji: '🚗',
    pun: '弟怕車',
    story: '要「出發」去機場了，可是「弟怕車」開太快，緊緊抱住安全帶！',
    example: 'Check the departure time on the screen.',
    exampleZh: '請查看螢幕上的起飛出發時間。'
  },
  {
    id: 21, theme: 'travel', level: 1,
    word: 'destination', phonetic: '/ˌdɛstɪˈneɪʃən/', pos: 'n.', zh: '目的地',
    emoji: '📍', subEmoji: '🏰',
    pun: '爹斯提內神',
    story: '跟著「爹斯」導航，終於抵達夢幻遊樂園「目的地」！',
    example: 'Japan is a popular holiday destination.',
    exampleZh: '日本是一個很受歡迎的度假目的地。'
  },
  {
    id: 22, theme: 'travel', level: 1,
    word: 'customs', phonetic: '/ˈkʌstəmz/', pos: 'n.', zh: '海關；風俗習慣',
    emoji: '🛂', subEmoji: '🐶',
    pun: '卡斯桶',
    story: '過「海關」時行李箱卡在「卡斯桶」檢查口，米格魯聞一聞說過關！',
    example: 'All travelers must pass through customs.',
    exampleZh: '所有旅客都必須通過海關檢查。'
  },
  {
    id: 23, theme: 'travel', level: 1,
    word: 'reserve', phonetic: '/rɪˈzɜːrv/', pos: 'v.', zh: '預訂；保留',
    emoji: '🛎️', subEmoji: '🪑',
    pun: '你座福',
    story: '先打電話「預訂」好位子，到了就能享「你座福」，完全不用排隊！',
    example: 'We should reserve a hotel room early.',
    exampleZh: '我們應該提早預訂飯店房間。'
  },
  {
    id: 24, theme: 'travel', level: 1,
    word: 'delay', phonetic: '/dɪˈleɪ/', pos: 'v./n.', zh: '延誤；耽擱',
    emoji: '⏳', subEmoji: '😴',
    pun: '弟累',
    story: '飛機「延誤」兩小時，等到「弟累」了直接靠在爸爸肩上睡著！',
    example: 'Heavy rain caused a flight delay.',
    exampleZh: '大雨導致航班延誤。'
  },
  {
    id: 25, theme: 'travel', level: 1,
    word: 'souvenir', phonetic: '/ˌsuːvəˈnɪr/', pos: 'n.', zh: '紀念品',
    emoji: '🎁', subEmoji: '🧸',
    pun: '蘇佛尼兒',
    story: '買隻超可愛的「蘇佛尼兒」小熊「紀念品」，送給好朋友！',
    example: 'I bought a keychain as a souvenir.',
    exampleZh: '我買了一個鑰匙圈當作紀念品。'
  },
  {
    id: 26, theme: 'travel', level: 2,
    word: 'accommodate', phonetic: '/əˈkɑːmədeɪt/', pos: 'v.', zh: '容納；提供住宿',
    emoji: '🏨', subEmoji: '🐻',
    pun: '阿卡摸袋',
    story: '超大飯店可以「容納」一百隻小熊，還貼心「提供住宿」和毛毯！',
    example: 'This hotel can accommodate 300 guests.',
    exampleZh: '這間飯店可以容納三百位房客。'
  },
  {
    id: 27, theme: 'travel', level: 2,
    word: 'currency', phonetic: '/ˈkɜːrənsi/', pos: 'n.', zh: '貨幣；紙鈔',
    emoji: '💱', subEmoji: '🍛',
    pun: '咖哩洗',
    story: '出國前先換好當地「貨幣」，千萬別掉進「咖哩」裡拿去「洗」喔！',
    example: 'You can exchange currency at the airport.',
    exampleZh: '你可以在機場兌換外幣。'
  },
  {
    id: 28, theme: 'travel', level: 1,
    word: 'passenger', phonetic: '/ˈpæsəndʒər/', pos: 'n.', zh: '乘客；旅客',
    emoji: '🧑‍✈️', subEmoji: '🚌',
    pun: '拍森哥',
    story: '公車上的「乘客」請坐好，司機「拍森哥」要轉彎囉！',
    example: 'Every passenger needs to fasten their seat belt.',
    exampleZh: '每位乘客都需要繫好安全帶。'
  },
  {
    id: 29, theme: 'travel', level: 1,
    word: 'shuttle', phonetic: '/ˈʃʌtəl/', pos: 'n.', zh: '接駁車',
    emoji: '🚐', subEmoji: '💨',
    pun: '蝦頭',
    story: '飯店免費的「接駁車」車頭畫著一隻大「蝦頭」，開超快來接我們！',
    example: 'The airport shuttle runs every 15 minutes.',
    exampleZh: '機場接駁車每十五分鐘發一班車。'
  },
  {
    id: 30, theme: 'travel', level: 1,
    word: 'terminal', phonetic: '/ˈtɜːrmɪnəl/', pos: 'n.', zh: '航廈；終點站',
    emoji: '🏢', subEmoji: '✈️',
    pun: '特米諾',
    story: '來到第一「航廈」，超大螢幕寫著「特米諾」歡迎登機！',
    example: 'Our flight leaves from Terminal 2.',
    exampleZh: '我們的班機從第二航廈起飛。'
  },

  // ==================== 3. MONEY & SHOPPING (15 words) ====================
  {
    id: 31, theme: 'money', level: 1,
    word: 'budget', phonetic: '/ˈbʌdʒɪt/', pos: 'n.', zh: '預算',
    emoji: '💰', subEmoji: '🐷',
    pun: '巴結他',
    story: '想跟爸爸多要一點買玩具的「預算」，只好先撒嬌「巴結他」啦！',
    example: 'We need to stay within our travel budget.',
    exampleZh: '我們需要把花費控制在旅遊預算內。'
  },
  {
    id: 32, theme: 'money', level: 1,
    word: 'receipt', phonetic: '/rɪˈsiːt/', pos: 'n.', zh: '收據；發票',
    emoji: '🧾', subEmoji: '🎉',
    pun: '你喜的',
    story: '買完東西記得拿「收據」發票，中大獎就是「你喜的」大驚喜！',
    example: 'Keep your receipt in case you want a refund.',
    exampleZh: '請保留收據，以防你需要退費。'
  },
  {
    id: 33, theme: 'money', level: 2,
    word: 'voucher', phonetic: '/ˈvaʊtʃər/', pos: 'n.', zh: '兌換券；折價券',
    emoji: '🎟️', subEmoji: '🤩',
    pun: '哇好賺',
    story: '抽到免費冰淇淋「兌換券」，小朋友開心大喊「哇好賺」！',
    example: 'Use this voucher to get a free coffee.',
    exampleZh: '使用這張兌換券可免費換一杯咖啡。'
  },
  {
    id: 34, theme: 'money', level: 2,
    word: 'reimburse', phonetic: '/ˌriːɪmˈbɜːrs/', pos: 'v.', zh: '報銷；償還費用',
    emoji: '💸', subEmoji: '🚌',
    pun: '理應補絲',
    story: '幫公司先付了車錢，會計說「理應補」錢給你，馬上幫你「報銷」！',
    example: 'The company will reimburse your train ticket.',
    exampleZh: '公司將會報銷你的火車票費用。'
  },
  {
    id: 35, theme: 'money', level: 2,
    word: 'invoice', phonetic: '/ˈɪnvɔɪs/', pos: 'n.', zh: '發票；請款單',
    emoji: '📑', subEmoji: '🔊',
    pun: '音佛絲',
    story: '這張會唱歌的「請款發票」，打開就會發出「音佛絲」提醒付錢！',
    example: 'Please pay the invoice within 30 days.',
    exampleZh: '請在三十天內支付這張發票款項。'
  },
  {
    id: 36, theme: 'money', level: 1,
    word: 'discount', phonetic: '/ˈdɪskaʊnt/', pos: 'n.', zh: '折扣；打折',
    emoji: '🏷️', subEmoji: '🛍️',
    pun: '低斯靠',
    story: '看到超低價「折扣」標籤，大家「低斯靠」過去瘋狂搶購！',
    example: 'Members enjoy a 20 percent discount today.',
    exampleZh: '會員今天享有八折優惠。'
  },
  {
    id: 37, theme: 'money', level: 1,
    word: 'refund', phonetic: '/ˈriːfʌnd/', pos: 'n./v.', zh: '退款；退費',
    emoji: '💵', subEmoji: '↩️',
    pun: '你放',
    story: '玩具少了一塊零件，店員說「你放」心，馬上全額「退款」！',
    example: 'The store gave me a full refund.',
    exampleZh: '店家給了我全額退款。'
  },
  {
    id: 38, theme: 'money', level: 2,
    word: 'bargain', phonetic: '/ˈbɑːrɡən/', pos: 'n./v.', zh: '便宜貨；討價還價',
    emoji: '🛒', subEmoji: '😆',
    pun: '八根',
    story: '買「八根」香蕉竟然只要十塊錢，這真是超划算的「便宜貨」！',
    example: 'This winter coat was a real bargain.',
    exampleZh: '這件冬大衣真是買到賺到的便宜貨。'
  },
  {
    id: 39, theme: 'money', level: 2,
    word: 'expense', phonetic: '/ɪkˈspɛns/', pos: 'n.', zh: '花費；開銷',
    emoji: '💳', subEmoji: '🧮',
    pun: '一個十便士',
    story: '每天記帳算「開銷」，「一個十便士」都不能漏掉！',
    example: 'Travel expenses are covered by the office.',
    exampleZh: '出差花費由公司負擔。'
  },
  {
    id: 40, theme: 'money', level: 1,
    word: 'profit', phonetic: '/ˈprɑːfɪt/', pos: 'n.', zh: '利潤；收益',
    emoji: '📈', subEmoji: '🍋',
    pun: '胖肥的',
    story: '擺攤賣檸檬汁大賺「利潤」，小豬撲滿變得「胖肥的」！',
    example: 'Our lemonade stand made a great profit.',
    exampleZh: '我們的檸檬汁攤位賺了不少利潤。'
  },
  {
    id: 41, theme: 'money', level: 1,
    word: 'purchase', phonetic: '/ˈpɜːrtʃəs/', pos: 'v./n.', zh: '購買；採購品',
    emoji: '🛍️', subEmoji: '🐱',
    pun: '怕吃死',
    story: '在超市「購買」一整車零食，媽媽笑說這麼多「怕吃」不完啦！',
    example: 'You can purchase tickets online.',
    exampleZh: '你可以在網路上購買門票。'
  },
  {
    id: 42, theme: 'money', level: 1,
    word: 'afford', phonetic: '/əˈfɔːrd/', pos: 'v.', zh: '負擔得起；買得起',
    emoji: '🏦', subEmoji: '🚗',
    pun: '阿福的',
    story: '存了好久零用錢，終於「買得起」「阿福的」酷炫模型車！',
    example: 'I saved enough money to afford a new bike.',
    exampleZh: '我存夠了錢買得起一台新腳踏車。'
  },
  {
    id: 43, theme: 'money', level: 2,
    word: 'deposit', phonetic: '/dɪˈpɑːzɪt/', pos: 'n./v.', zh: '訂金；存款',
    emoji: '🪙', subEmoji: '🔐',
    pun: '弟怕擠',
    story: '把壓歲錢存進銀行當「存款」，因為「弟怕擠」在口袋裡會掉出來！',
    example: 'We paid a small deposit for the party room.',
    exampleZh: '我們為派對房間付了一筆小訂金。'
  },
  {
    id: 44, theme: 'money', level: 2,
    word: 'warranty', phonetic: '/ˈwɔːrənti/', pos: 'n.', zh: '保固書；保證',
    emoji: '🛡️', subEmoji: '🔧',
    pun: '我保證替',
    story: '買電器都有一年「保固」，店員拍胸脯說壞了「我保證替」你修！',
    example: 'This laptop comes with a two-year warranty.',
    exampleZh: '這台筆電附有兩年保固。'
  },
  {
    id: 45, theme: 'money', level: 2,
    word: 'transaction', phonetic: '/trænˈzækʃən/', pos: 'n.', zh: '交易；買賣',
    emoji: '📲', subEmoji: '✨',
    pun: '轉帳神',
    story: '手機嗶一聲完成「交易」，爸爸簡直是快速付款的「轉帳神」！',
    example: 'The online transaction took only two seconds.',
    exampleZh: '這筆線上交易只花了兩秒鐘。'
  },

  // ==================== 4. DINING & FOOD (15 words) ====================
  {
    id: 46, theme: 'dining', level: 1,
    word: 'beverage', phonetic: '/ˈbɛvərɪdʒ/', pos: 'n.', zh: '飲料',
    emoji: '🧋', subEmoji: '🐻',
    pun: '貝佛瑞吉',
    story: '渴死了！快點一杯冰涼珍奶「飲料」，「杯杯」喝光光！',
    example: 'Would you like a hot or cold beverage?',
    exampleZh: '請問您要熱飲還是冷飲？'
  },
  {
    id: 47, theme: 'dining', level: 1,
    word: 'appetite', phonetic: '/ˈæpətaɪt/', pos: 'n.', zh: '食慾；胃口',
    emoji: '😋', subEmoji: '🍎',
    pun: '愛派泰',
    story: '聞到香噴噴蘋果派和泰式料理，「愛派泰」讓人「食慾」大開！',
    example: 'Swimming always gives me a huge appetite.',
    exampleZh: '游泳總是讓我胃口大開。'
  },
  {
    id: 48, theme: 'dining', level: 2,
    word: 'cuisine', phonetic: '/kwɪˈziːn/', pos: 'n.', zh: '料理；菜餚',
    emoji: '🍜', subEmoji: '👨‍🍳',
    pun: '虧心',
    story: '大廚端出頂級各國「料理」，不好好稱讚一下會覺得「虧心」呢！',
    example: 'Taipei is famous for its delicious local cuisine.',
    exampleZh: '台北以美味的在地料理聞名。'
  },
  {
    id: 49, theme: 'dining', level: 2,
    word: 'banquet', phonetic: '/ˈbæŋkwɪt/', pos: 'n.', zh: '盛宴；大宴會',
    emoji: '🎊', subEmoji: '🍗',
    pun: '班貴的',
    story: '全班慶功舉辦豪華「盛宴」，吃這桌「班貴的」大餐超開心！',
    example: 'Over 200 guests attended the wedding banquet.',
    exampleZh: '超過兩百位賓客參加了婚禮盛宴。'
  },
  {
    id: 50, theme: 'dining', level: 2,
    word: 'cater', phonetic: '/ˈkeɪtər/', pos: 'v.', zh: '提供外燴餐飲',
    emoji: '🍱', subEmoji: '🚐',
    pun: '給他',
    story: '派對不用自己煮，找「外燴」直接把滿滿美食「給他」送過來！',
    example: 'A local chef will cater our family party.',
    exampleZh: '一位在地主廚會為我們的家庭派對提供外燴。'
  },
  {
    id: 51, theme: 'dining', level: 2,
    word: 'complimentary', phonetic: '/ˌkɑːmpləˈmɛntəri/', pos: 'adj.', zh: '免費招待的',
    emoji: '🆓', subEmoji: '🥐',
    pun: '康不理門特利',
    story: '飯店早餐是「免費招待的」，不用付錢「慷慨」吃到飽！',
    example: 'All hotel guests receive complimentary breakfast.',
    exampleZh: '所有飯店房客都享有免費早餐。'
  },
  {
    id: 52, theme: 'dining', level: 1,
    word: 'ingredient', phonetic: '/ɪnˈɡriːdiənt/', pos: 'n.', zh: '食材；原料',
    emoji: '🥕', subEmoji: '🥦',
    pun: '硬瓜一點',
    story: '煮濃湯的秘密「食材」，就是加入「硬瓜一點」和新鮮紅蘿蔔！',
    example: 'Fresh ingredients make the soup taste amazing.',
    exampleZh: '新鮮的食材讓這碗湯喝起來超美味。'
  },
  {
    id: 53, theme: 'dining', level: 2,
    word: 'utensil', phonetic: '/juːˈtɛnsəl/', pos: 'n.', zh: '餐具；廚具',
    emoji: '🍴', subEmoji: '🥄',
    pun: '有天勺',
    story: '吃飯一定要拿好「餐具」，「有天勺」子和叉子一起開動！',
    example: 'Clean utensils are placed beside every plate.',
    exampleZh: '乾淨的餐具擺在每個盤子旁邊。'
  },
  {
    id: 54, theme: 'dining', level: 1,
    word: 'reservation', phonetic: '/ˌrɛzərˈveɪʃən/', pos: 'n.', zh: '訂位；預約',
    emoji: '📞', subEmoji: '🍝',
    pun: '熱色飛神',
    story: '熱門餐廳沒先「訂位」吃不到，快像閃電一樣先預約座位！',
    example: 'I have a dinner reservation under the name Lin.',
    exampleZh: '我有一個林先生的晚餐訂位。'
  },
  {
    id: 55, theme: 'dining', level: 1,
    word: 'specialty', phonetic: '/ˈspɛʃəlti/', pos: 'n.', zh: '招牌菜；專長',
    emoji: '⭐', subEmoji: '🥟',
    pun: '是配秀的',
    story: '這道小籠包是老闆的「招牌菜」，端上桌簡直「是配秀的」主角！',
    example: 'Beef noodle soup is the house specialty.',
    exampleZh: '牛肉麵是這家店的招牌菜。'
  },
  {
    id: 56, theme: 'dining', level: 2,
    word: 'refreshment', phonetic: '/rɪˈfrɛʃmənt/', pos: 'n.', zh: '點心與茶水',
    emoji: '🧁', subEmoji: '🍵',
    pun: '你飛爽門',
    story: '中場休息吃點「茶點心」，喝完果汁立刻提神像「飛爽」一樣！',
    example: 'Light refreshments will be served after the talk.',
    exampleZh: '演講結束後將提供輕食與茶點。'
  },
  {
    id: 57, theme: 'dining', level: 1,
    word: 'portion', phonetic: '/ˈpɔːrʃən/', pos: 'n.', zh: '一份（食物）；部分',
    emoji: '🍕', subEmoji: '🍰',
    pun: '破神',
    story: '這家店的炸雞「份量」大到「破神」紀錄，兩個人分一份剛剛好！',
    example: 'The restaurant serves very generous portions.',
    exampleZh: '這家餐廳給的份量非常大方。'
  },
  {
    id: 58, theme: 'dining', level: 1,
    word: 'crispy', phonetic: '/ˈkrɪspi/', pos: 'adj.', zh: '酥脆的',
    emoji: '🍟', subEmoji: '🍗',
    pun: '咔滋皮',
    story: '咬一口炸薯條發出「咔滋皮」的聲音，超級「酥脆」！',
    example: 'Kids love crispy fries with ketchup.',
    exampleZh: '小朋友都愛酥脆的薯條配番茄醬。'
  },
  {
    id: 59, theme: 'dining', level: 1,
    word: 'flavor', phonetic: '/ˈfleɪvər/', pos: 'n.', zh: '口味；風味',
    emoji: '🍦', subEmoji: '🍓',
    pun: '飛來味',
    story: '草莓冰淇淋「飛來味」道超香甜，你最喜歡哪一種「口味」？',
    example: 'Chocolate is my favorite ice cream flavor.',
    exampleZh: '巧克力是我最喜歡的冰淇淋口味。'
  },
  {
    id: 60, theme: 'dining', level: 1,
    word: 'tip', phonetic: '/tɪp/', pos: 'n./v.', zh: '小費；實用秘訣',
    emoji: '💡', subEmoji: '🪙',
    pun: '踢鋪',
    story: '服務超棒給點「小費」，大廚還悄悄告訴你做菜的「小秘訣」！',
    example: 'Here is a helpful tip for learning new words.',
    exampleZh: '這裡有一個背新單字的實用小秘訣。'
  },

  // ==================== 5. COMMUNICATION (15 words) ====================
  {
    id: 61, theme: 'talk', level: 2,
    word: 'negotiate', phonetic: '/nɪˈɡoʊʃieɪt/', pos: 'v.', zh: '談判；協商',
    emoji: '🤝', subEmoji: '💬',
    pun: '你夠誰的',
    story: '買東西跟老闆「協商談判」：「你夠誰的，多送一顆糖果嘛！」',
    example: 'Both teams met to negotiate a fair deal.',
    exampleZh: '雙方團隊見面協商一份公平的協議。'
  },
  {
    id: 62, theme: 'talk', level: 1,
    word: 'confirm', phonetic: '/kənˈfɜːrm/', pos: 'v.', zh: '確認；證實',
    emoji: '✔️', subEmoji: '🐶',
    pun: '肯奉',
    story: '柴柴點頭「確認」收到指令，大聲說我「肯奉」命照辦！',
    example: 'Please call to confirm your flight time.',
    exampleZh: '請打電話確認你的航班時間。'
  },
  {
    id: 63, theme: 'talk', level: 2,
    word: 'persuade', phonetic: '/pərˈsweɪd/', pos: 'v.', zh: '說服；勸說',
    emoji: '🗣️', subEmoji: '🥺',
    pun: '怕睡的',
    story: '小朋友眨巴眼睛「說服」爸媽：「我不是怕睡的，再講一個故事嘛！」',
    example: 'She persuaded her dad to visit the zoo.',
    exampleZh: '她說服了爸爸帶她去動物園。'
  },
  {
    id: 64, theme: 'talk', level: 2,
    word: 'clarify', phonetic: '/ˈklærəfaɪ/', pos: 'v.', zh: '澄清；說明清楚',
    emoji: '🔍', subEmoji: '✨',
    pun: '可來理白',
    story: '有誤會別擔心，打開手電筒「可來理白」，把事情「說明清楚」！',
    example: 'Could you clarify the rules of this game?',
    exampleZh: '你可以把這個遊戲的規則說明清楚嗎？'
  },
  {
    id: 65, theme: 'talk', level: 1,
    word: 'notify', phonetic: '/ˈnoʊtəfaɪ/', pos: 'v.', zh: '通知；告知',
    emoji: '🔔', subEmoji: '📢',
    pun: '腦提飛',
    story: '叮咚！發個「通知」讓消息「腦提飛」進大家的手機裡！',
    example: 'We will notify you as soon as the package arrives.',
    exampleZh: '包裹一到我們就會立刻通知你。'
  },
  {
    id: 66, theme: 'talk', level: 1,
    word: 'feedback', phonetic: '/ˈfiːdbæk/', pos: 'n.', zh: '回饋意見',
    emoji: '💭', subEmoji: '👍',
    pun: '餵回去',
    story: '把你的「回饋意見」像餵零食一樣「餵回去 (feed back)」給老師聽！',
    example: 'Thank you for your helpful feedback.',
    exampleZh: '謝謝你寶貴的回饋意見。'
  },
  {
    id: 67, theme: 'talk', level: 2,
    word: 'proposal', phonetic: '/prəˈpoʊzəl/', pos: 'n.', zh: '提案；建議計畫',
    emoji: '💡', subEmoji: '📜',
    pun: '撲跑走',
    story: '想出超讚的週末野餐「提案」，興奮得「撲跑走」去給全家人看！',
    example: 'Everyone loved her proposal for the family trip.',
    exampleZh: '大家都超喜歡她的家庭旅行提案。'
  },
  {
    id: 68, theme: 'talk', level: 2,
    word: 'compromise', phonetic: '/ˈkɑːmprəmaɪz/', pos: 'n./v.', zh: '妥協；各退一步',
    emoji: '⚖️', subEmoji: '🍦',
    pun: '康不賣死',
    story: '一個想吃披薩一個想吃拉麵？大家「各退一步妥協」，中午披薩晚上拉麵！',
    example: 'We reached a happy compromise on dinner.',
    exampleZh: '我們對晚餐達成了開心的妥協。'
  },
  {
    id: 69, theme: 'talk', level: 2,
    word: 'inquiry', phonetic: '/ɪnˈkwaɪəri/', pos: 'n.', zh: '詢問；查詢',
    emoji: '❓', subEmoji: '🦉',
    pun: '硬快問你',
    story: '好奇寶寶有很多「詢問」，拉著貓頭鷹老師「硬快問你」十萬個為什麼！',
    example: 'Please send your inquiry to customer service.',
    exampleZh: '請將您的詢問寄給客服中心。'
  },
  {
    id: 70, theme: 'talk', level: 1,
    word: 'respond', phonetic: '/rɪˈspɑːnd/', pos: 'v.', zh: '回覆；回應',
    emoji: '💬', subEmoji: '⚡',
    pun: '你死胖',
    story: '朋友傳訊息誇你變壯了，快禮貌「回覆」：別鬧啦！',
    example: 'He responded to my message right away.',
    exampleZh: '他馬上就回覆了我的訊息。'
  },
  {
    id: 71, theme: 'talk', level: 1,
    word: 'recommend', phonetic: '/ˌrɛkəˈmɛnd/', pos: 'v.', zh: '推薦',
    emoji: '🌟', subEmoji: '📚',
    pun: '熱可麵',
    story: '天冷強烈「推薦」這家「熱可麵」，吃一碗全身暖呼呼！',
    example: 'I highly recommend this fun storybook.',
    exampleZh: '我非常推薦這本有趣的故事書。'
  },
  {
    id: 72, theme: 'talk', level: 2,
    word: 'emphasize', phonetic: '/ˈɛmfəsaɪz/', pos: 'v.', zh: '強調；重視',
    emoji: '📣', subEmoji: '❗',
    pun: '摁發賽司',
    story: '老師拿大聲公「強調」重點，連字體大小 (size) 都特別放大！',
    example: 'The coach emphasized teamwork during practice.',
    exampleZh: '教練在練習時特別強調團隊合作。'
  },
  {
    id: 73, theme: 'talk', level: 1,
    word: 'apologize', phonetic: '/əˈpɑːlədʒaɪz/', pos: 'v.', zh: '道歉',
    emoji: '🙇', subEmoji: '💐',
    pun: '阿婆老宅子',
    story: '不小心踢球碰到「阿婆老宅子」的門，乖寶寶立刻鞠躬「道歉」！',
    example: 'I apologize for being five minutes late.',
    exampleZh: '我很抱歉遲到了五分鐘。'
  },
  {
    id: 74, theme: 'talk', level: 1,
    word: 'announce', phonetic: '/əˈnaʊns/', pos: 'v.', zh: '宣布；公告',
    emoji: '🎺', subEmoji: '👑',
    pun: '阿鬧司',
    story: '吹起喇叭「宣布」好消息，全場歡呼熱鬧得像「阿鬧司」！',
    example: 'The host will announce the game winner soon.',
    exampleZh: '主持人很快就會宣布遊戲冠軍。'
  },
  {
    id: 75, theme: 'talk', level: 1,
    word: 'fluent', phonetic: '/ˈfluːənt/', pos: 'adj.', zh: '流利的',
    emoji: '🌊', subEmoji: '🦜',
    pun: '浮流恩特',
    story: '每天玩遊戲背單字，英文講得像流水一樣「浮流」超「流利」！',
    example: 'She speaks fluent English and Mandarin.',
    exampleZh: '她能說一口流利的英文和中文。'
  },

  // ==================== 6. CAREER & INTERVIEW (15 words) ====================
  {
    id: 76, theme: 'career', level: 2,
    word: 'candidate', phonetic: '/ˈkændɪdət/', pos: 'n.', zh: '候選人；求職者',
    emoji: '🧑‍💼', subEmoji: '🏆',
    pun: '看你對的',
    story: '這麼多「候選人」來面試，老闆笑說「看你對的」就決定錄取你！',
    example: 'She is the strongest candidate for the role.',
    exampleZh: '她是這個職位最具實力的候選人。'
  },
  {
    id: 77, theme: 'career', level: 1,
    word: 'resume', phonetic: '/ˈrɛzəmeɪ/', pos: 'n.', zh: '履歷表',
    emoji: '📄', subEmoji: '✨',
    pun: '熱日妹',
    story: '把最棒的才藝都寫進「履歷表」，讓面試官一眼就記住你！',
    example: 'Update your resume before applying.',
    exampleZh: '應徵前請記得更新你的履歷表。'
  },
  {
    id: 78, theme: 'career', level: 2,
    word: 'qualification', phonetic: '/ˌkwɑːləfəˈkeɪʃən/', pos: 'n.', zh: '資格；學經歷條件',
    emoji: '🎓', subEmoji: '🏅',
    pun: '誇你飛給神',
    story: '考過超多證照擁有滿滿「資格」，大家「誇你飛」天像考神！',
    example: 'What qualifications do I need for this job?',
    exampleZh: '這份工作需要什麼資格條件？'
  },
  {
    id: 79, theme: 'career', level: 2,
    word: 'recruit', phonetic: '/rɪˈkruːt/', pos: 'v.', zh: '招募；徵才',
    emoji: '🧲', subEmoji: '🌟',
    pun: '你酷特',
    story: '冒險小隊正在「招募」新隊員，看到「你酷特」別厲害馬上邀請加入！',
    example: 'The club wants to recruit more young players.',
    exampleZh: '社團想要招募更多小小選手。'
  },
  {
    id: 80, theme: 'career', level: 1,
    word: 'interview', phonetic: '/ˈɪntərvjuː/', pos: 'n./v.', zh: '面試；採訪',
    emoji: '🎙️', subEmoji: '😊',
    pun: '音特V',
    story: '去「面試」時微笑比個「V」，大方展現自信一定過關！',
    example: 'He prepared well for his job interview.',
    exampleZh: '他為工作面試做了充分準備。'
  },
  {
    id: 81, theme: 'career', level: 1,
    word: 'salary', phonetic: '/ˈsæləri/', pos: 'n.', zh: '薪水',
    emoji: '💵', subEmoji: '🥬',
    pun: '沙拉裡',
    story: '發「薪水」啦！千萬別把鈔票不小心藏在「沙拉裡」吃掉喔！',
    example: 'The company offers a competitive salary.',
    exampleZh: '這家公司提供很有競爭力的薪水。'
  },
  {
    id: 82, theme: 'career', level: 1,
    word: 'benefit', phonetic: '/ˈbɛnəfɪt/', pos: 'n.', zh: '好處；員工福利',
    emoji: '🎁', subEmoji: '🌈',
    pun: '搬你飛',
    story: '超棒的公司「福利」好處多多，開心到快「搬你飛」上天！',
    example: 'Reading daily brings many benefits.',
    exampleZh: '每天閱讀會帶來許多好處。'
  },
  {
    id: 83, theme: 'career', level: 1,
    word: 'experience', phonetic: '/ɪkˈspɪriəns/', pos: 'n.', zh: '經驗；體驗',
    emoji: '🧭', subEmoji: '🏕️',
    pun: '一個十皮人司',
    story: '去露營探險獲得滿滿「經驗值」，就像打電動升級一樣！',
    example: 'Camping in the forest was an exciting experience.',
    exampleZh: '在森林露營是一次超棒的體驗。'
  },
  {
    id: 84, theme: 'career', level: 2,
    word: 'reference', phonetic: '/ˈrɛfərəns/', pos: 'n.', zh: '參考資料；推薦信',
    emoji: '📚', subEmoji: '🦉',
    pun: '熱佛人司',
    story: '寫報告需要查「參考資料」，熱心的老師也幫你寫「推薦信」！',
    example: 'Keep this word list for future reference.',
    exampleZh: '保留這張單字表供未來參考。'
  },
  {
    id: 85, theme: 'career', level: 2,
    word: 'applicant', phonetic: '/ˈæplɪkənt/', pos: 'n.', zh: '申請人；應徵者',
    emoji: '🙋', subEmoji: '🍎',
    pun: '愛婆力肯',
    story: '每位「申請人」都帶著紅「蘋果」和滿滿努力前來報名！',
    example: 'Over 50 applicants applied for the scholarship.',
    exampleZh: '超過五十位申請人報名這項獎學金。'
  },
  {
    id: 86, theme: 'career', level: 1,
    word: 'position', phonetic: '/pəˈzɪʃən/', pos: 'n.', zh: '職位；位置',
    emoji: '🪑', subEmoji: '👑',
    pun: '破日神',
    story: '找到屬於自己的王座「位置」，成為團隊裡最強的「職位」擔當！',
    example: 'She applied for a teaching position.',
    exampleZh: '她應徵了一個老師的職位。'
  },
  {
    id: 87, theme: 'career', level: 2,
    word: 'potential', phonetic: '/pəˈtɛnʃəl/', pos: 'n./adj.', zh: '潛力；潛在的',
    emoji: '🌟', subEmoji: '🐣',
    pun: '破天秀',
    story: '小小蛋殼裡藏著「破天秀」般的無限「潛力」，準備大放異彩！',
    example: 'Every child has amazing potential.',
    exampleZh: '每個孩子都有驚人的潛力。'
  },
  {
    id: 88, theme: 'career', level: 1,
    word: 'reliable', phonetic: '/rɪˈlaɪəbəl/', pos: 'adj.', zh: '可靠的；值得信賴的',
    emoji: '🐕', subEmoji: '🛡️',
    pun: '你來阿伯',
    story: '最「可靠」的導盲犬柴柴，大家喊「你來」就能放心交給牠！',
    example: 'Anna is a very reliable teammate.',
    exampleZh: '安娜是一位非常可靠的隊友。'
  },
  {
    id: 89, theme: 'career', level: 2,
    word: 'ambitious', phonetic: '/æmˈbɪʃəs/', pos: 'adj.', zh: '有抱負的；企圖心強的',
    emoji: '🏔️', subEmoji: '🚩',
    pun: '俺必勝',
    story: '充滿「抱負與企圖心」的小勇士插上旗子大喊：「俺必勝」！',
    example: 'He set an ambitious goal to read 50 books.',
    exampleZh: '他定下讀完五十本書的遠大目標。'
  },
  {
    id: 90, theme: 'career', level: 1,
    word: 'volunteer', phonetic: '/ˌvɑːlənˈtɪr/', pos: 'n./v.', zh: '志工；自願幫忙',
    emoji: '🤲', subEmoji: '❤️',
    pun: '我能提兒',
    story: '熱心的小「志工」舉手說「我能提」重物，自願幫大家服務！',
    example: 'Many students volunteer at the animal shelter.',
    exampleZh: '許多學生在動物之家當志工。'
  },

  // ==================== 7. TECH & DELIVERY (15 words) ====================
  {
    id: 91, theme: 'tech', level: 1,
    word: 'shipment', phonetic: '/ˈʃɪpmənt/', pos: 'n.', zh: '貨物運送；一批貨',
    emoji: '🚢', subEmoji: '📦',
    pun: '雪不慢',
    story: '這批「運送的貨物」搭大船 (ship) 過來，速度超快一點都不慢！',
    example: 'The new shipment of toys arrived this morning.',
    exampleZh: '這批新玩具貨物今天早上送到了。'
  },
  {
    id: 92, theme: 'tech', level: 2,
    word: 'inventory', phonetic: '/ˈɪnvəntɔːri/', pos: 'n.', zh: '庫存；存貨清單',
    emoji: '📊', subEmoji: '🧸',
    pun: '音分頭裡',
    story: '倉庫管理員「清點庫存」，每隻小熊都乖乖記在「清單」裡！',
    example: 'We check our store inventory every Monday.',
    exampleZh: '我們每週一都會盤點店裡庫存。'
  },
  {
    id: 93, theme: 'tech', level: 1,
    word: 'package', phonetic: '/ˈpækɪdʒ/', pos: 'n.', zh: '包裹；包裝',
    emoji: '📦', subEmoji: '🎀',
    pun: '拍客擠',
    story: '快遞按電鈴送「包裹」，全家「拍」手搶著拆開看驚喜！',
    example: 'A big mystery package is waiting at the door.',
    exampleZh: '門口有一個大神秘包裹在等著。'
  },
  {
    id: 94, theme: 'tech', level: 1,
    word: 'deliver', phonetic: '/dɪˈlɪvər/', pos: 'v.', zh: '運送；遞送',
    emoji: '🚚', subEmoji: '🍕',
    pun: '弟力發',
    story: '外送員「弟力發」揮超強腳力，五分鐘就把熱騰騰披薩「送到」！',
    example: 'They deliver fresh milk every morning.',
    exampleZh: '他們每天早上遞送新鮮牛奶。'
  },
  {
    id: 95, theme: 'tech', level: 1,
    word: 'upgrade', phonetic: '/ʌpˈɡreɪd/', pos: 'v./n.', zh: '升級；提升等級',
    emoji: '⬆️', subEmoji: '🤖',
    pun: '阿普貴的',
    story: '把機器人「升級」到最高等 (up + grade)，變身超級無敵版！',
    example: 'We upgraded our computer for faster speed.',
    exampleZh: '我們升級了電腦讓速度更快。'
  },
  {
    id: 96, theme: 'tech', level: 1,
    word: 'install', phonetic: '/ɪnˈstɔːl/', pos: 'v.', zh: '安裝',
    emoji: '📲', subEmoji: '⚙️',
    pun: '音絲投',
    story: '把這款背單字遊戲「安裝」進手機裡，天天打開玩超有趣！',
    example: 'Dad helped me install the new game app.',
    exampleZh: '爸爸幫我安裝了這款新的遊戲 App。'
  },
  {
    id: 97, theme: 'tech', level: 1,
    word: 'manual', phonetic: '/ˈmænjuəl/', pos: 'n.', zh: '使用手冊；說明書',
    emoji: '📘', subEmoji: '🛠️',
    pun: '慢牛喔',
    story: '組裝積木先看「說明書」，別像「慢牛喔」一樣亂裝裝反了！',
    example: 'Read the user manual before turning it on.',
    exampleZh: '開機前請先閱讀使用說明書。'
  },
  {
    id: 98, theme: 'tech', level: 2,
    word: 'malfunction', phonetic: '/mælˈfʌŋkʃən/', pos: 'n./v.', zh: '故障；失靈',
    emoji: '🔧', subEmoji: '🤖',
    pun: '毛放神',
    story: '掃地機器人「故障」原地轉圈圈，像隻「毛放神」的小貓咪！',
    example: 'A sensor malfunction stopped the toy train.',
    exampleZh: '感測器故障讓玩具火車停了下來。'
  },
  {
    id: 99, theme: 'tech', level: 2,
    word: 'assemble', phonetic: '/əˈsɛmbəl/', pos: 'v.', zh: '組裝；集合',
    emoji: '🧩', subEmoji: '🦸',
    pun: '阿森波',
    story: '英雄們「集合」一起「組裝」超大樂高城堡！',
    example: 'It took us an hour to assemble the bookshelf.',
    exampleZh: '我們花了一小時把書架組裝完成。'
  },
  {
    id: 100, theme: 'tech', level: 2,
    word: 'warehouse', phonetic: '/ˈwɛrhaʊs/', pos: 'n.', zh: '倉庫',
    emoji: '🏭', subEmoji: '📦',
    pun: '喂好司',
    story: '超大間存放貨物的「倉庫」，裡面大到喊一聲「喂～」都有回音！',
    example: 'Thousands of books are stored in the warehouse.',
    exampleZh: '成千上萬本書存放在這座倉庫裡。'
  },
  {
    id: 101, theme: 'tech', level: 2,
    word: 'fragile', phonetic: '/ˈfrædʒəl/', pos: 'adj.', zh: '易碎的；脆弱的',
    emoji: '🥚', subEmoji: '⚠️',
    pun: '飛來就',
    story: '箱子貼著「易碎品」標籤，千萬別亂丟，「飛來就」會破掉喔！',
    example: 'Handle this glass box carefully; it is fragile.',
    exampleZh: '請小心輕放這個玻璃箱，它是易碎品。'
  },
  {
    id: 102, theme: 'tech', level: 1,
    word: 'track', phonetic: '/træk/', pos: 'v./n.', zh: '追蹤；軌道',
    emoji: '🛰️', subEmoji: '🐾',
    pun: '吹克',
    story: '打開手機「追蹤」包裹跑到哪裡了，順著腳印軌道找得到！',
    example: 'You can track your delivery online.',
    exampleZh: '你可以在線上追蹤你的包裹進度。'
  },
  {
    id: 103, theme: 'tech', level: 1,
    word: 'device', phonetic: '/dɪˈvaɪs/', pos: 'n.', zh: '裝置；電子設備',
    emoji: '📱', subEmoji: '⌚',
    pun: '弟外絲',
    story: '平板、手錶都是酷炫的電子「裝置」，「弟」每天用它背單字！',
    example: 'Please turn off electronic devices before sleep.',
    exampleZh: '睡覺前請關掉電子裝置。'
  },
  {
    id: 104, theme: 'tech', level: 1,
    word: 'attach', phonetic: '/əˈtætʃ/', pos: 'v.', zh: '附加；貼上',
    emoji: '📎', subEmoji: '🖼️',
    pun: '阿貼趣',
    story: '寄信時別忘了「附加」可愛照片，「阿貼趣」用迴紋針夾緊緊！',
    example: 'I attached our family photo to the email.',
    exampleZh: '我在電子郵件裡附加了我們的全家福照片。'
  },
  {
    id: 105, theme: 'tech', level: 1,
    word: 'backup', phonetic: '/ˈbækʌp/', pos: 'n.', zh: '備份；後援',
    emoji: '☁️', subEmoji: '💾',
    pun: '背卡阿普',
    story: '重要照片一定要存雲端「備份」，就像後面 (back) 有超強後援！',
    example: 'Always make a backup of your homework files.',
    exampleZh: '一定要為你的作業檔案做備份。'
  },

  // ==================== 8. DAILY LIFE & EVENTS (15 words) ====================
  {
    id: 106, theme: 'life', level: 2,
    word: 'exhibition', phonetic: '/ˌɛksəˈbɪʃən/', pos: 'n.', zh: '展覽會',
    emoji: '🖼️', subEmoji: '🦖',
    pun: '愛看必神',
    story: '週末去看超酷恐龍「展覽」，愛看恐龍的小朋友眼睛發亮像看到神！',
    example: 'The art museum is hosting a dinosaur exhibition.',
    exampleZh: '美術館正在舉辦一場恐龍展覽。'
  },
  {
    id: 107, theme: 'life', level: 1,
    word: 'donate', phonetic: '/ˈdoʊneɪt/', pos: 'v.', zh: '捐贈',
    emoji: '💝', subEmoji: '🧸',
    pun: '豆內',
    story: '把整理好的故事書和玩具「捐贈」出去，就像把愛心裝進「豆內」分享！',
    example: 'We donated old storybooks to the local library.',
    exampleZh: '我們把舊故事書捐贈給社區圖書館。'
  },
  {
    id: 108, theme: 'life', level: 1,
    word: 'participate', phonetic: '/pɑːrˈtɪsəpeɪt/', pos: 'v.', zh: '參加；參與',
    emoji: '🏃', subEmoji: '🎉',
    pun: '爬梯是配的',
    story: '運動會開跑啦！大家都來「參加」，熱鬧派對 (party) 少不了你！',
    example: 'All students can participate in the drawing contest.',
    exampleZh: '所有學生都可以參加繪畫比賽。'
  },
  {
    id: 109, theme: 'life', level: 1,
    word: 'celebrate', phonetic: '/ˈsɛləbreɪt/', pos: 'v.', zh: '慶祝',
    emoji: '🎂', subEmoji: '🎈',
    pun: '誰樂不累',
    story: '今天考一百分大家一起「慶祝」，開心吹蠟燭「誰樂不累」！',
    example: 'Let us celebrate your birthday with a cake!',
    exampleZh: '我們用蛋糕來慶祝你的生日吧！'
  },
  {
    id: 110, theme: 'life', level: 2,
    word: 'facility', phonetic: '/fəˈsɪləti/', pos: 'n.', zh: '設施；設備場所',
    emoji: '🏊', subEmoji: '🎡',
    pun: '發洗力提',
    story: '這座公園有泳池和溜滑梯，超棒的運動「設施」讓人電力滿滿！',
    example: 'The community center has great sports facilities.',
    exampleZh: '社區中心有非常棒的運動設施。'
  },
  {
    id: 111, theme: 'life', level: 2,
    word: 'renovate', phonetic: '/ˈrɛnəveɪt/', pos: 'v.', zh: '翻新；重新裝潢',
    emoji: '🎨', subEmoji: '🏠',
    pun: '熱鬧為',
    story: '把舊房間「翻新裝潢」刷上亮晶晶新油漆，全家動員超「熱鬧」！',
    example: 'They plan to renovate the playground next month.',
    exampleZh: '他們計畫下個月翻新兒童遊戲場。'
  },
  {
    id: 112, theme: 'life', level: 1,
    word: 'available', phonetic: '/əˈveɪləbəl/', pos: 'adj.', zh: '有空的；可取得的',
    emoji: '🟢', subEmoji: '📅',
    pun: '阿為樂波',
    story: '週末爸媽都「有空」，亮起綠燈一起去公園玩球「樂波」！',
    example: 'Are you available for a picnic this Sunday?',
    exampleZh: '這個星期天你有空去野餐嗎？'
  },
  {
    id: 113, theme: 'life', level: 1,
    word: 'convenient', phonetic: '/kənˈviːnjənt/', pos: 'adj.', zh: '方便的；便利的',
    emoji: '🏪', subEmoji: '✨',
    pun: '肯為你恩',
    story: '樓下轉角就有便利商店，買牛奶超級「方便」！',
    example: 'Living near the MRT station is very convenient.',
    exampleZh: '住在捷運站附近非常方便。'
  },
  {
    id: 114, theme: 'life', level: 1,
    word: 'environment', phonetic: '/ɪnˈvaɪrənmənt/', pos: 'n.', zh: '環境；大自然',
    emoji: '🌍', subEmoji: '🌳',
    pun: '音外人門',
    story: '保護地球美麗的「環境」，隨手關燈愛護每一棵大樹！',
    example: 'Recycling helps protect our environment.',
    exampleZh: '資源回收有助於保護我們的環境。'
  },
  {
    id: 115, theme: 'life', level: 2,
    word: 'maintain', phonetic: '/meɪnˈteɪn/', pos: 'v.', zh: '維持；保養',
    emoji: '🚲', subEmoji: '🛠️',
    pun: '每天',
    story: '好習慣要「每天」練習「維持」，腳踏車也要定期上油「保養」！',
    example: 'Daily practice helps you maintain your English skills.',
    exampleZh: '每天練習能幫你維持英文實力。'
  },
  {
    id: 116, theme: 'life', level: 1,
    word: 'prevent', phonetic: '/prɪˈvɛnt/', pos: 'v.', zh: '預防；防止',
    emoji: '🧼', subEmoji: '🛡️',
    pun: '撲你飛',
    story: '勤洗手就能「預防」感冒病毒「撲你飛」過來！',
    example: 'Washing hands helps prevent getting sick.',
    exampleZh: '洗手有助於預防生病。'
  },
  {
    id: 117, theme: 'life', level: 2,
    word: 'nutrition', phonetic: '/nuːˈtrɪʃən/', pos: 'n.', zh: '營養',
    emoji: '🥗', subEmoji: '🥛',
    pun: '牛趣神',
    story: '喝牛奶吃青菜補充滿滿「營養」，長高高像「牛趣神」一樣強壯！',
    example: 'Good nutrition helps children grow strong.',
    exampleZh: '均衡的營養幫助孩子強壯成長。'
  },
  {
    id: 118, theme: 'life', level: 1,
    word: 'routine', phonetic: '/ruːˈtiːn/', pos: 'n.', zh: '日常作息；例行公事',
    emoji: '🌞', subEmoji: '🪥',
    pun: '路挺',
    story: '每天早起刷牙、背五個單字的「日常作息」，堅持下去「路挺」順的！',
    example: 'Playing this word game is our favorite daily routine.',
    exampleZh: '玩這款單字遊戲是我們最愛的日常作息。'
  },
  {
    id: 119, theme: 'life', level: 1,
    word: 'relax', phonetic: '/rɪˈlæks/', pos: 'v.', zh: '放鬆；休息',
    emoji: '🏖️', subEmoji: '😌',
    pun: '你來睡',
    story: '闖關完成後躺在沙發上「放鬆」一下，柴柴說「你來睡」個午覺吧！',
    example: 'Listen to soft music to relax after school.',
    exampleZh: '放學後聽點輕音樂放鬆一下。'
  },
  {
    id: 120, theme: 'life', level: 1,
    word: 'energy', phonetic: '/ˈɛnərdʒi/', pos: 'n.', zh: '精力；能量',
    emoji: '⚡', subEmoji: '🔋',
    pun: '俺能急',
    story: '吃飽早餐電力 100%，充滿「能量」大喊「俺能急」速起飛！',
    example: 'Kids always have endless energy to play.',
    exampleZh: '小朋友玩起來總是精力無窮。'
  }
];
