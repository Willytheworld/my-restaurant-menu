export interface RawMenuItem {
  id: string
  name: string
  category: string
  price: number
  emoji: string
  image: string | null
  tags: string[]
  description: string
  note: string | null
}

export const menuRaw: RawMenuItem[] = [
  // ── 麵食類 ──────────────────────────────────────────
  { id: 'n-01', name: '蘭州牛肉麵', category: 'noodle', price: 130, emoji: '🍜', image: null, tags: [], description: '正宗蘭州清湯骨底，手工拉麵，香嫩牛肉片', note: null },
  { id: 'n-02', name: '牛肉酸辣粉', category: 'noodle', price: 120, emoji: '🌶️', image: null, tags: ['spicy'], description: '牛肉配香辣酸辣粉，麻辣開胃', note: null },
  { id: 'n-03', name: '豬肉酸辣粉', category: 'noodle', price: 100, emoji: '🌶️', image: null, tags: ['spicy'], description: '豬肉片搭配酸辣粉，風味濃郁', note: null },
  { id: 'n-04', name: '肥腸酸辣粉', category: 'noodle', price: 100, emoji: '🌶️', image: null, tags: ['spicy'], description: '肥腸軟嫩入味，搭配酸辣粉絕配', note: null },
  { id: 'n-05', name: '時蔬酸辣粉', category: 'noodle', price: 100, emoji: '🌶️', image: null, tags: ['spicy', 'vegetarian'], description: '當季新鮮蔬菜，爽口酸辣', note: null },
  { id: 'n-06', name: '鴨血酸辣粉', category: 'noodle', price: 100, emoji: '🌶️', image: null, tags: ['spicy'], description: '鴨血嫩滑，搭配酸辣粉香氣十足', note: null },
  { id: 'n-07', name: '原味酸辣粉', category: 'noodle', price: 90, emoji: '🍜', image: null, tags: [], description: '不加肉的酸辣粉，清爽原味', note: null },
  { id: 'n-08', name: '東北冷麵', category: 'noodle', price: 110, emoji: '🍜', image: null, tags: [], description: '東北風味冷麵，清爽Q彈', note: null },
  { id: 'n-09', name: '麻辣麵', category: 'noodle', price: 90, emoji: '🌶️', image: null, tags: ['spicy'], description: '花椒麻辣湯底，夠辣夠爽', note: null },
  { id: 'n-10', name: '酢醬麵', category: 'noodle', price: 80, emoji: '🍜', image: null, tags: [], description: '傳統炸醬麵，醬香濃郁', note: null },
  { id: 'n-11', name: '烤冷麵', category: 'noodle', price: 70, emoji: '🍜', image: null, tags: [], description: '鐵板烤製冷麵，外脆內軟', note: null },
  { id: 'n-12', name: '肉類小菜/盤', category: 'noodle', price: 60, emoji: '🥩', image: null, tags: ['sideDish'], description: '每盤精選肉類小菜', note: null },
  { id: 'n-13', name: '麻辣鴨血/盤', category: 'noodle', price: 50, emoji: '🌶️', image: null, tags: ['sideDish', 'spicy'], description: '麻辣鴨血，軟嫩入味', note: null },
  { id: 'n-14', name: '時蔬小菜/盤', category: 'noodle', price: 50, emoji: '🥗', image: null, tags: ['sideDish', 'vegetarian'], description: '當季新鮮蔬菜小菜', note: null },
  { id: 'n-15', name: '鋁箔包飲料', category: 'noodle', price: 15, emoji: '🥤', image: null, tags: ['drink'], description: '各式鋁箔包飲料', note: null },
  { id: 'n-16', name: '加多寶', category: 'noodle', price: 50, emoji: '🥤', image: null, tags: ['drink'], description: '正宗加多寶涼茶', note: null },
  { id: 'n-17', name: '啤酒', category: 'noodle', price: 40, emoji: '🍺', image: null, tags: ['drink'], description: '冰涼啤酒', note: null },

  // ── 燒烤類 ──────────────────────────────────────────
  { id: 'b-01', name: '羊肉', category: 'bbq', price: 55, emoji: '🍖', image: null, tags: [], description: '鮮嫩羊肉串，炭火烤製', note: null },
  { id: 'b-02', name: '牛肉', category: 'bbq', price: 45, emoji: '🥩', image: null, tags: [], description: '精選牛肉串，鮮嫩多汁', note: null },
  { id: 'b-03', name: '豬瘦肉', category: 'bbq', price: 35, emoji: '🍖', image: null, tags: [], description: '豬里脊肉串，口感扎實', note: null },
  { id: 'b-04', name: '豬五花肉', category: 'bbq', price: 35, emoji: '🥓', image: null, tags: [], description: '五花肉串，肥瘦相間香氣四溢', note: null },
  { id: 'b-05', name: '干豆腐串(10個)', category: 'bbq', price: 55, emoji: '🟡', image: null, tags: ['vegetarian'], description: '干豆腐串，一份10個，烤至金黃', note: null },
  { id: 'b-06', name: '雞肉', category: 'bbq', price: 35, emoji: '🍗', image: null, tags: [], description: '嫩雞肉串，外焦內嫩', note: null },
  { id: 'b-07', name: '雞心', category: 'bbq', price: 30, emoji: '🍗', image: null, tags: [], description: '雞心串，Q彈有嚼勁', note: null },
  { id: 'b-08', name: '雞胗', category: 'bbq', price: 30, emoji: '🍗', image: null, tags: [], description: '雞胗串，嚼勁十足', note: null },
  { id: 'b-09', name: '雞皮', category: 'bbq', price: 30, emoji: '🍗', image: null, tags: [], description: '雞皮串，烤至酥脆', note: null },
  { id: 'b-10', name: '七里香', category: 'bbq', price: 35, emoji: '🍗', image: null, tags: [], description: '雞尾椎肉，肉質鮮甜', note: null },
  { id: 'b-11', name: '烤貴蛋', category: 'bbq', price: 35, emoji: '🥚', image: null, tags: [], description: '炭烤鵪鶉蛋，外焦香嫩', note: null },
  { id: 'b-12', name: '雞翅', category: 'bbq', price: 40, emoji: '🍗', image: null, tags: [], description: '雞翅烤至焦香，皮脆肉嫩', note: null },
  { id: 'b-13', name: '熱狗', category: 'bbq', price: 35, emoji: '🌭', image: null, tags: [], description: '炭烤熱狗，外皮酥脆', note: null },
  { id: 'b-14', name: '花枝丸', category: 'bbq', price: 25, emoji: '🦑', image: null, tags: [], description: '花枝丸，Q彈鮮甜', note: null },
  { id: 'b-15', name: '蔥肉捲', category: 'bbq', price: 55, emoji: '🌿', image: null, tags: [], description: '青蔥豬肉捲，蔥香濃郁', note: null },
  { id: 'b-16', name: '金針菇捲', category: 'bbq', price: 55, emoji: '🍄', image: null, tags: [], description: '豬肉捲金針菇，層次豐富', note: null },
  { id: 'b-17', name: '干豆腐捲', category: 'bbq', price: 35, emoji: '🟡', image: null, tags: ['vegetarian'], description: '干豆腐捲，素食首選', note: null },
  { id: 'b-18', name: '馬鈴薯', category: 'bbq', price: 25, emoji: '🥔', image: null, tags: ['vegetarian'], description: '炭烤馬鈴薯片，外酥內鬆', note: null },
  { id: 'b-19', name: '茄子', category: 'bbq', price: 25, emoji: '🍆', image: null, tags: ['vegetarian'], description: '烤茄子，軟嫩入味', note: null },
  { id: 'b-20', name: '洋蔥', category: 'bbq', price: 25, emoji: '🧅', image: null, tags: ['vegetarian'], description: '烤洋蔥，甜香多汁', note: null },
  { id: 'b-21', name: '花椰菜', category: 'bbq', price: 25, emoji: '🥦', image: null, tags: ['vegetarian'], description: '炭烤花椰菜，清香爽脆', note: null },
  { id: 'b-22', name: '杏鮑菇', category: 'bbq', price: 25, emoji: '🍄', image: null, tags: ['vegetarian'], description: '烤杏鮑菇，鮮嫩Q彈', note: null },
  { id: 'b-23', name: '香菇', category: 'bbq', price: 25, emoji: '🍄', image: null, tags: ['vegetarian'], description: '烤香菇，香氣濃郁', note: null },
  { id: 'b-24', name: '青椒', category: 'bbq', price: 25, emoji: '🫑', image: null, tags: ['vegetarian'], description: '烤青椒，清甜爽口', note: null },
  { id: 'b-25', name: '四季豆', category: 'bbq', price: 30, emoji: '🌿', image: null, tags: ['vegetarian'], description: '烤四季豆，清脆可口', note: null },
  { id: 'b-26', name: '甜不辣', category: 'bbq', price: 30, emoji: '🔴', image: null, tags: [], description: '甜不辣，Q彈鮮甜', note: null },
  { id: 'b-27', name: '饅頭', category: 'bbq', price: 25, emoji: '🍞', image: null, tags: ['vegetarian'], description: '炭烤饅頭，外酥內軟', note: null },
  { id: 'b-28', name: '米血糕', category: 'bbq', price: 25, emoji: '⬛', image: null, tags: [], description: '台灣傳統米血糕，軟糯香醇', note: null },
  { id: 'b-29', name: '豆干', category: 'bbq', price: 25, emoji: '🟤', image: null, tags: ['vegetarian'], description: '炭烤豆干，香Q入味', note: null },
]
