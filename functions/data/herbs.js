/**
 * 中医花卉数据库
 * 包含常见中药花卉的详细信息
 */

export const herbsData = [
  {
    id: 1,
    name: '菊花',
    latinName: 'Chrysanthemum morifolium',
    category: '清热药',
    nature: '微寒',
    flavor: '甘、苦',
    meridians: ['肺', '肝'],
    effects: ['疏散风热', '平肝明目', '清热解毒'],
    indications: '用于风热感冒、头痛眩晕、目赤肿痛、眼目昏花',
    dosage: '5-10克',
    cautions: '脾胃虚寒者慎用',
    image: '/images/herbs/juhua.jpg',
    season: '秋季',
    origin: '安徽、浙江、河南',
    story: '菊花自古被文人墨客所喜爱，陶渊明"采菊东篱下，悠然见南山"的诗句流传千古。菊花不仅观赏价值高，更是重要的中药材，具有清肝明目的功效。',
    recipes: [
      { name: '菊花茶', ingredients: ['菊花5克', '开水适量'], method: '将菊花放入杯中，冲入沸水，盖上盖子焖5分钟即可饮用。' },
      { name: '菊花枸杞茶', ingredients: ['菊花3克', '枸杞10克'], method: '菊花和枸杞一起放入杯中，用沸水冲泡，焖5分钟后饮用。' }
    ],
    relatedHerbs: [2, 5, 8]
  },
  {
    id: 2,
    name: '金银花',
    latinName: 'Lonicera japonica',
    category: '清热药',
    nature: '寒',
    flavor: '甘',
    meridians: ['肺', '心', '胃'],
    effects: ['清热解毒', '疏散风热'],
    indications: '用于痈肿疔疮、喉痹、丹毒、热毒血痢、风热感冒、温病发热',
    dosage: '6-15克',
    cautions: '脾胃虚寒及气虚疮疡脓清者忌用',
    image: '/images/herbs/jinyinhua.jpg',
    season: '夏季',
    origin: '山东、河南、湖北',
    story: '金银花初开为白色，后转为黄色，黄白相映，故名金银花。自古被誉为清热解毒的良药，在中医临床应用极为广泛。',
    recipes: [
      { name: '金银花露', ingredients: ['金银花10克', '冰糖适量'], method: '金银花加水煎煮，过滤后加入冰糖调味，冷却后饮用。' }
    ],
    relatedHerbs: [1, 3, 7]
  },
  {
    id: 3,
    name: '玫瑰花',
    latinName: 'Rosa rugosa',
    category: '理气药',
    nature: '温',
    flavor: '甘、微苦',
    meridians: ['肝', '脾'],
    effects: ['行气解郁', '和血散瘀'],
    indications: '用于肝胃气痛、食少呕恶、月经不调、跌扑伤痛',
    dosage: '3-6克',
    cautions: '阴虚火旺者慎用',
    image: '/images/herbs/meiguihua.jpg',
    season: '春夏',
    origin: '甘肃、山东、江苏',
    story: '玫瑰花不仅是爱情的象征，在中医中更是理气解郁的佳品。其芳香浓郁，能疏肝理气，特别适合情志不畅的女性。',
    recipes: [
      { name: '玫瑰花茶', ingredients: ['玫瑰花5朵', '蜂蜜适量'], method: '玫瑰花用温水冲泡，加入蜂蜜调味即可。' },
      { name: '玫瑰红枣茶', ingredients: ['玫瑰花3朵', '红枣5颗'], method: '玫瑰花和红枣一起煮水，温热饮用。' }
    ],
    relatedHerbs: [4, 6, 9]
  },
  {
    id: 4,
    name: '桂花',
    latinName: 'Osmanthus fragrans',
    category: '温里药',
    nature: '温',
    flavor: '辛',
    meridians: ['肺', '脾', '肾'],
    effects: ['温肺化饮', '散寒止痛'],
    indications: '用于痰饮咳喘、脘腹冷痛、肠风血痢、经闭痛经、寒疝腹痛、牙痛、口臭',
    dosage: '3-5克',
    cautions: '阴虚火旺者忌用',
    image: '/images/herbs/guihua.jpg',
    season: '秋季',
    origin: '广西、四川、浙江',
    story: '桂花香气馥郁，"八月桂花遍地开"的民谣传唱至今。桂花不仅可制作美食，还具有温肺化饮的药用价值。',
    recipes: [
      { name: '桂花糖', ingredients: ['新鲜桂花100克', '白糖200克'], method: '桂花洗净晾干，与白糖混合腌制，密封保存。' },
      { name: '桂花茶', ingredients: ['干桂花3克', '绿茶3克'], method: '桂花和绿茶一起冲泡，香气宜人。' }
    ],
    relatedHerbs: [3, 5, 10]
  },
  {
    id: 5,
    name: '茉莉花',
    latinName: 'Jasminum sambac',
    category: '理气药',
    nature: '温',
    flavor: '辛、甘',
    meridians: ['脾', '胃', '肝'],
    effects: ['理气开郁', '辟秽和中'],
    indications: '用于下痢腹痛、目赤肿痛、疮疡肿毒',
    dosage: '3-6克',
    cautions: '热盛者慎用',
    image: '/images/herbs/molihua.jpg',
    season: '夏季',
    origin: '福建、广东、台湾',
    story: '茉莉花洁白芬芳，"好一朵美丽的茉莉花"唱遍大江南北。茉莉花茶是中国十大名茶之一，具有理气解郁的功效。',
    recipes: [
      { name: '茉莉花茶', ingredients: ['茉莉花5克', '绿茶3克'], method: '茉莉花和绿茶混合冲泡，香气清新。' }
    ],
    relatedHerbs: [1, 3, 4]
  },
  {
    id: 6,
    name: '月季花',
    latinName: 'Rosa chinensis',
    category: '活血药',
    nature: '温',
    flavor: '甘',
    meridians: ['肝'],
    effects: ['活血调经', '疏肝解郁'],
    indications: '用于气滞血瘀、月经不调、痛经、闭经、胸胁胀痛',
    dosage: '3-6克',
    cautions: '孕妇忌用',
    image: '/images/herbs/yuejihua.jpg',
    season: '四季',
    origin: '江苏、山东、河北',
    story: '月季花四季常开，又称"月月红"。在中医中，月季花是调经活血的良药，特别适合女性调理月经。',
    recipes: [
      { name: '月季花茶', ingredients: ['月季花5朵', '红糖适量'], method: '月季花用沸水冲泡，加入红糖调味。' }
    ],
    relatedHerbs: [3, 7, 9]
  },
  {
    id: 7,
    name: '槐花',
    latinName: 'Sophora japonica',
    category: '止血药',
    nature: '微寒',
    flavor: '苦',
    meridians: ['肝', '大肠'],
    effects: ['凉血止血', '清肝泻火'],
    indications: '用于便血、痔血、血痢、崩漏、吐血、衄血、肝热目赤、头痛眩晕',
    dosage: '5-10克',
    cautions: '脾胃虚寒者慎用',
    image: '/images/herbs/huaihua.jpg',
    season: '春夏',
    origin: '河北、山东、河南',
    story: '槐花盛开时节，满树洁白如雪，清香四溢。槐花不仅可食用，还是重要的止血药材。',
    recipes: [
      { name: '槐花蜜', ingredients: ['新鲜槐花200克', '蜂蜜适量'], method: '槐花洗净晾干，与蜂蜜混合腌制。' },
      { name: '槐花茶', ingredients: ['干槐花10克'], method: '槐花用沸水冲泡，代茶饮用。' }
    ],
    relatedHerbs: [1, 2, 8]
  },
  {
    id: 8,
    name: '荷花',
    latinName: 'Nelumbo nucifera',
    category: '收涩药',
    nature: '平',
    flavor: '甘',
    meridians: ['心', '肝'],
    effects: ['清心凉血', '止血化瘀'],
    indications: '用于暑热烦渴、小儿惊痫、妇人血崩',
    dosage: '5-10克',
    cautions: '无明显禁忌',
    image: '/images/herbs/hehua.jpg',
    season: '夏季',
    origin: '湖北、湖南、江苏',
    story: '荷花"出淤泥而不染"，自古被视为高洁的象征。荷花全身是宝，花、叶、藕、莲子均可入药。',
    recipes: [
      { name: '荷花茶', ingredients: ['荷花瓣5克', '绿茶3克'], method: '荷花瓣和绿茶一起冲泡，清香宜人。' }
    ],
    relatedHerbs: [1, 7, 10]
  },
  {
    id: 9,
    name: '芍药',
    latinName: 'Paeonia lactiflora',
    category: '补血药',
    nature: '微寒',
    flavor: '苦、酸',
    meridians: ['肝', '脾'],
    effects: ['养血调经', '敛阴止汗', '柔肝止痛'],
    indications: '用于血虚萎黄、月经不调、自汗、盗汗、胁痛、腹痛、四肢挛痛',
    dosage: '6-15克',
    cautions: '虚寒腹痛泄泻者慎用',
    image: '/images/herbs/shaoyao.jpg',
    season: '春夏',
    origin: '安徽、浙江、四川',
    story: '芍药花大色艳，有"花相"之称。白芍是常用的补血药材，能养血柔肝，调经止痛。',
    recipes: [
      { name: '芍药甘草汤', ingredients: ['白芍12克', '甘草6克'], method: '白芍和甘草一起煎煮，用于缓急止痛。' }
    ],
    relatedHerbs: [3, 6, 10]
  },
  {
    id: 10,
    name: '牡丹',
    latinName: 'Paeonia suffruticosa',
    category: '清热凉血药',
    nature: '微寒',
    flavor: '苦、辛',
    meridians: ['心', '肝', '肾'],
    effects: ['清热凉血', '活血散瘀'],
    indications: '用于热入营血、温毒发斑、吐血衄血、夜热早凉、无汗骨蒸、经闭痛经、跌扑伤痛、痈肿疮毒',
    dosage: '6-12克',
    cautions: '孕妇及月经过多者慎用',
    image: '/images/herbs/mudan.jpg',
    season: '春季',
    origin: '安徽、山东、河南',
    story: '牡丹雍容华贵，被誉为"花中之王"。牡丹皮（丹皮）是重要的清热凉血药材，具有活血散瘀的功效。',
    recipes: [
      { name: '丹皮茶', ingredients: ['牡丹皮6克', '绿茶3克'], method: '牡丹皮煎煮后，用药汁冲泡绿茶。' }
    ],
    relatedHerbs: [8, 9, 1]
  },
  {
    id: 11,
    name: '红花',
    latinName: 'Carthamus tinctorius',
    category: '活血药',
    nature: '温',
    flavor: '辛',
    meridians: ['心', '肝'],
    effects: ['活血通经', '散瘀止痛'],
    indications: '用于经闭、痛经、恶露不行、胸痹心痛、瘀滞腹痛、胸胁刺痛、跌扑损伤、疮疡肿痛',
    dosage: '3-10克',
    cautions: '孕妇禁用',
    image: '/images/herbs/honghua.jpg',
    season: '夏季',
    origin: '新疆、河南、浙江',
    story: '红花色泽鲜艳，是著名的活血化瘀药材。藏红花更是名贵药材，具有强大的活血功效。',
    recipes: [
      { name: '红花酒', ingredients: ['红花50克', '白酒500ml'], method: '红花浸泡在白酒中，密封15天后饮用。' }
    ],
    relatedHerbs: [6, 9, 3]
  },
  {
    id: 12,
    name: '凌霄花',
    latinName: 'Campsis grandiflora',
    category: '活血药',
    nature: '微寒',
    flavor: '甘、酸',
    meridians: ['肝', '心包'],
    effects: ['活血通经', '凉血祛风'],
    indications: '用于月经不调、经闭、癥瘕、产后乳肿、风疹瘙痒、痤疮',
    dosage: '5-10克',
    cautions: '孕妇忌用',
    image: '/images/herbs/lingxiaohua.jpg',
    season: '夏秋',
    origin: '江苏、浙江、福建',
    story: '凌霄花攀援而上，花开如喇叭，色彩艳丽。在中医中，凌霄花具有活血通经、凉血祛风的功效。',
    recipes: [
      { name: '凌霄花茶', ingredients: ['凌霄花5克'], method: '凌霄花用沸水冲泡，代茶饮用。' }
    ],
    relatedHerbs: [6, 11, 3]
  }
]

/**
 * 根据ID获取花卉信息
 */
export function getHerbById(id) {
  return herbsData.find(herb => herb.id === id)
}

/**
 * 根据分类获取花卉列表
 */
export function getHerbsByCategory(category) {
  return herbsData.filter(herb => herb.category === category)
}

/**
 * 搜索花卉
 */
export function searchHerbs(keyword) {
  const lowerKeyword = keyword.toLowerCase()
  return herbsData.filter(herb =>
    herb.name.toLowerCase().includes(lowerKeyword) ||
    herb.latinName.toLowerCase().includes(lowerKeyword) ||
    herb.effects.some(effect => effect.includes(keyword)) ||
    herb.indications.includes(keyword)
  )
}

/**
 * 获取所有分类
 */
export function getAllCategories() {
  const categories = [...new Set(herbsData.map(herb => herb.category))]
  return categories
}
