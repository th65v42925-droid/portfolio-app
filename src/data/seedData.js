export const TOP_TAGS = [
  '#標籤',
  '#插畫',
  '#設計',
  '#排版',
  '#手繪',
  '#角色設計',
  '#光影參考',
  '#黑長直',
  '#日系插畫',
  '#透視構圖',
  '#背景練習',
  '#排版參考'
];

export const INITIAL_SEARCH_HISTORY = [
  '#黑長直',
  '#日系插畫',
  '#角色設計',
  '#背景練習',
  '#排版參考',
  '#透視構圖',
  '#光影參考'
];

export const INITIAL_NOTIFICATIONS = [
  {
    id: 'notif-1',
    type: 'like',
    actorId: 'Zoe_Sketch',
    text: '喜歡了你的作品「NOIR ISSUE 04 雜誌封面設計」',
    targetPostId: 'post-9',
    createdAt: '5 分鐘前',
    read: false
  },
  {
    id: 'notif-2',
    type: 'comment',
    actorId: 'Andy_Art',
    text: '在你的作品留言：「黑白對比與月蝕焦點抓得很好！」',
    targetPostId: 'post-9',
    createdAt: '18 分鐘前',
    read: false
  },
  {
    id: 'notif-3',
    type: 'follow',
    actorId: 'Chen_114',
    text: '開始追蹤你了',
    targetUserId: 'Chen_114',
    createdAt: '1 小時前',
    read: false
  },
  {
    id: 'notif-4',
    type: 'community_msg',
    actorId: '設計交流群',
    text: '群內有新訊息：「週末有人要一起練習兩點透視嗎？」',
    targetCommunityId: 'comm-1',
    createdAt: '2 小時前',
    read: false
  },
  {
    id: 'notif-5',
    type: 'community_invite',
    actorId: 'Lin_Design',
    text: '邀請你加入社群「技藝競賽討論區」',
    targetCommunityId: 'comm-3',
    createdAt: '昨天',
    read: true
  }
];

export const INITIAL_COMMUNITIES = [
  {
    id: 'comm-1',
    name: '設計交流群',
    description: '平面構成、海報排版與日常作品互評交流。',
    ownerId: 'Andy_Art',
    memberIds: ['ID_1144A019', 'Andy_Art', 'Zoe_Sketch', 'Lin_Design'],
    membersCount: 128,
    pinnedBy: ['ID_1144A019'],
    unread: true,
    lastActivity: '剛才：新作品發布',
    messages: [
      { id: 'm1', authorId: 'Andy_Art', text: '歡迎大家把這週的排版練習貼上來互相給建議！', createdAt: '10 分鐘前' },
      { id: 'm2', authorId: 'Zoe_Sketch', text: '我剛整理了一張網格海報參考，給大家參考～', postId: 'post-2', imageUrl: '/wallpaper/wp-02.jpg', createdAt: '5 分鐘前' }
    ]
  },
  {
    id: 'comm-2',
    name: '電繪練習社',
    description: '角色厚塗、賽璐璐與光影筆刷研究。',
    ownerId: 'ID_1144A019',
    memberIds: ['ID_1144A019', 'Zoe_Sketch', 'Chen_114'],
    membersCount: 84,
    pinnedBy: ['ID_1144A019'],
    unread: false,
    lastActivity: '10 分鐘前',
    messages: [
      { id: 'm3', authorId: 'Chen_114', text: '請問大家角色背光邊緣通常用什麼圖層模式？', createdAt: '10 分鐘前' }
    ]
  },
  {
    id: 'comm-3',
    name: '技藝競賽討論區',
    description: '全國高級中等學校技藝競賽商業廣告／電腦繪圖備賽專區。',
    ownerId: 'Lin_Design',
    memberIds: ['Lin_Design', 'Andy_Art'],
    membersCount: 45,
    pinnedBy: [],
    unread: true,
    lastActivity: '2 小時前',
    messages: [
      { id: 'm4', authorId: 'Lin_Design', text: '本週模擬題限時 3 小時，記得注意出血與字級層次。', createdAt: '2 小時前' }
    ]
  },
  {
    id: 'comm-4',
    name: '插畫靈感庫',
    description: '每日分享構圖、色彩搭配與氛圍參考圖。',
    ownerId: 'Design_User',
    memberIds: ['ID_1144A019', 'Design_User'],
    membersCount: 156,
    pinnedBy: [],
    unread: false,
    lastActivity: '3 小時前',
    messages: []
  },
  {
    id: 'comm-5',
    name: '高職設計群聯誼',
    description: '跨校設計科、廣設科、美工科同學作品交流。',
    ownerId: 'Art_User',
    memberIds: ['Art_User'],
    membersCount: 72,
    pinnedBy: [],
    unread: false,
    lastActivity: '昨天',
    messages: []
  }
];

export const INITIAL_BOARDS = [
  {
    id: 'board-1',
    ownerId: 'ID_1144A019',
    name: '技藝競賽排版參考',
    postIds: ['post-2', 'post-5', 'post-9']
  },
  {
    id: 'board-2',
    ownerId: 'ID_1144A019',
    name: '角色光影與線稿靈感',
    postIds: ['post-1', 'post-3', 'post-7']
  }
];

export const INITIAL_USERS = [
  {
    id: 'ID_1144A019',
    email: 'demo@portfolio.app',
    password: '123456',
    avatarInitials: 'ID',
    avatarColor: '#3B3B44',
    following: ['Andy_Art', 'Zoe_Sketch', 'Lin_Design', 'Chen_114'],
    followersCount: 128,
    viewsCount: '2.4K',
    likesCount: 540
  },
  {
    id: 'Andy_Art',
    email: 'andy@portfolio.app',
    password: '123456',
    avatarInitials: 'AN',
    avatarColor: '#4B2E39',
    following: ['Zoe_Sketch', 'ID_1144A019'],
    followersCount: 312,
    viewsCount: '5.1K',
    likesCount: 890
  },
  {
    id: 'Zoe_Sketch',
    email: 'zoe@portfolio.app',
    password: '123456',
    avatarInitials: 'ZO',
    avatarColor: '#2B3A4A',
    following: ['Andy_Art', 'Lin_Design'],
    followersCount: 245,
    viewsCount: '3.8K',
    likesCount: 610
  },
  {
    id: 'Lin_Design',
    email: 'lin@portfolio.app',
    password: '123456',
    avatarInitials: 'LN',
    avatarColor: '#354032',
    following: ['ID_1144A019'],
    followersCount: 184,
    viewsCount: '2.9K',
    likesCount: 430
  },
  {
    id: 'Chen_114',
    email: 'chen@portfolio.app',
    password: '123456',
    avatarInitials: 'CH',
    avatarColor: '#453A2B',
    following: ['Andy_Art'],
    followersCount: 96,
    viewsCount: '1.7K',
    likesCount: 275
  },
  {
    id: 'Design_User',
    email: 'design@portfolio.app',
    password: '123456',
    avatarInitials: 'DU',
    avatarColor: '#383047',
    following: [],
    followersCount: 420,
    viewsCount: '7.2K',
    likesCount: 1200
  },
  {
    id: 'Art_User',
    email: 'art@portfolio.app',
    password: '123456',
    avatarInitials: 'AU',
    avatarColor: '#2D3D3D',
    following: [],
    followersCount: 158,
    viewsCount: '2.1K',
    likesCount: 390
  }
];

export const INITIAL_POSTS = [
  {
    id: 'post-1',
    authorId: 'Andy_Art',
    title: '黑長直角色光影練習',
    description: '高對比剪影與背光測試，強化輪廓辨識度。',
    tags: ['#插畫', '#角色設計', '#黑長直'],
    imageUrl: '/wallpaper/wp-01.jpg',
    aspectRatio: '3 / 4',
    isPublic: true,
    likes: 124,
    likedBy: [],
    comments: [
      { id: 'c1', authorId: 'Zoe_Sketch', text: '背光邊緣處理得很乾淨！', createdAt: '10 分鐘前' }
    ],
    createdAt: Date.now() - 1000 * 60 * 30
  },
  {
    id: 'post-2',
    authorId: 'Zoe_Sketch',
    title: '日系插畫構圖參考',
    description: '技藝競賽插畫模擬題：視線引導與色彩層次。',
    tags: ['#插畫', '#日系插畫', '#設計'],
    imageUrl: '/wallpaper/wp-02.jpg',
    aspectRatio: '4 / 3',
    isPublic: true,
    likes: 98,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 60
  },
  {
    id: 'post-3',
    authorId: 'Lin_Design',
    title: '氛圍光影與色調研究',
    description: '冷暖色光影交界線練習。',
    tags: ['#手繪', '#光影參考'],
    imageUrl: '/wallpaper/wp-03.jpg',
    aspectRatio: '1 / 1',
    isPublic: true,
    likes: 76,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 90
  },
  {
    id: 'post-4',
    authorId: 'Chen_114',
    title: '角色動態與服裝褶皺',
    description: '動態線條與服飾細節參考。',
    tags: ['#插畫', '#角色設計'],
    imageUrl: '/wallpaper/wp-04.jpg',
    aspectRatio: '3 / 4',
    isPublic: true,
    likes: 142,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 120
  },
  {
    id: 'post-5',
    authorId: 'Andy_Art',
    title: '背景透視與景深習作',
    description: '遠近景空氣透視層次表現。',
    tags: ['#手繪', '#背景練習', '#透視構圖'],
    imageUrl: '/wallpaper/wp-05.jpg',
    aspectRatio: '4 / 5',
    isPublic: true,
    likes: 115,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 150
  },
  {
    id: 'post-6',
    authorId: 'Zoe_Sketch',
    title: '版面視覺焦點練習',
    description: '主體與背景留白的節奏控制。',
    tags: ['#設計', '#排版', '#排版參考'],
    imageUrl: '/wallpaper/wp-06.jpg',
    aspectRatio: '4 / 3',
    isPublic: true,
    likes: 89,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 180
  },
  {
    id: 'post-7',
    authorId: 'Lin_Design',
    title: '日系角色神情速寫',
    description: '五官比例與眼神光位置測試。',
    tags: ['#插畫', '#角色設計', '#日系插畫'],
    imageUrl: '/wallpaper/wp-07.jpg',
    aspectRatio: '3 / 4',
    isPublic: true,
    likes: 133,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 210
  },
  {
    id: 'post-8',
    authorId: 'Chen_114',
    title: '質感筆刷與色彩過渡',
    description: '厚塗筆觸與材質反光測試。',
    tags: ['#手繪', '#光影參考'],
    imageUrl: '/wallpaper/wp-08.jpg',
    aspectRatio: '1 / 1',
    isPublic: true,
    likes: 91,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 240
  },
  {
    id: 'post-9',
    authorId: 'Andy_Art',
    title: '暗調氛圍插畫參考',
    description: '低飽和度背景搭配局部高飽和亮點。',
    tags: ['#插畫', '#黑長直', '#光影參考'],
    imageUrl: '/wallpaper/wp-09.jpg',
    aspectRatio: '4 / 5',
    isPublic: true,
    likes: 158,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 270
  },
  {
    id: 'post-10',
    authorId: 'Zoe_Sketch',
    title: '空間構圖與視平線',
    description: '廣角鏡頭張力與前景遮擋運用。',
    tags: ['#透視構圖', '#背景練習'],
    imageUrl: '/wallpaper/wp-10.jpg',
    aspectRatio: '4 / 3',
    isPublic: true,
    likes: 104,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 300
  },
  {
    id: 'post-11',
    authorId: 'Design_User',
    title: '視覺設計與色彩構成',
    description: '高識別度主視覺與排版節奏。',
    tags: ['#設計', '#排版', '#排版參考'],
    imageUrl: '/wallpaper/wp-11.jpg',
    aspectRatio: '3 / 4',
    isPublic: true,
    likes: 215,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 330
  },
  {
    id: 'post-12',
    authorId: 'Art_User',
    title: '角色立繪與光影張力',
    description: '戲劇性打光與細節刻畫。',
    tags: ['#插畫', '#角色設計'],
    imageUrl: '/wallpaper/wp-12.jpg',
    aspectRatio: '4 / 3',
    isPublic: true,
    likes: 184,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 360
  },
  {
    id: 'post-13',
    authorId: 'Design_User',
    title: '日系場景光線運用',
    description: '逆光空氣感與色彩散射效果。',
    tags: ['#插畫', '#日系插畫', '#背景練習'],
    imageUrl: '/wallpaper/wp-13.jpg',
    aspectRatio: '1 / 1',
    isPublic: true,
    likes: 162,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 390
  },
  {
    id: 'post-14',
    authorId: 'Art_User',
    title: '極簡構圖與比例研究',
    description: '視覺重心配置與三分法應用。',
    tags: ['#設計', '#排版'],
    imageUrl: '/wallpaper/wp-14.jpg',
    aspectRatio: '3 / 4',
    isPublic: true,
    likes: 147,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 420
  },
  {
    id: 'post-15',
    authorId: 'Design_User',
    title: '黑長直角色氛圍圖',
    description: '髮絲流向與光影層次參考。',
    tags: ['#黑長直', '#角色設計', '#插畫'],
    imageUrl: '/wallpaper/wp-15.jpg',
    aspectRatio: '4 / 5',
    isPublic: true,
    likes: 201,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 450
  },
  {
    id: 'post-16',
    authorId: 'Art_User',
    title: '手繪質感與色塊練習',
    description: '筆觸保留與明暗交界處理。',
    tags: ['#手繪', '#光影參考'],
    imageUrl: '/wallpaper/wp-16.jpg',
    aspectRatio: '4 / 3',
    isPublic: true,
    likes: 129,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 480
  },
  {
    id: 'post-17',
    authorId: 'Design_User',
    title: '大氣透視與環境敘事',
    description: '遠景建築群與光束引導。',
    tags: ['#背景練習', '#透視構圖'],
    imageUrl: '/wallpaper/wp-17.jpg',
    aspectRatio: '3 / 4',
    isPublic: true,
    likes: 173,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 510
  },
  {
    id: 'post-18',
    authorId: 'Art_User',
    title: '日系插畫色彩對比',
    description: '高飽和點綴色與暗部傾向控制。',
    tags: ['#日系插畫', '#插畫'],
    imageUrl: '/wallpaper/wp-18.jpg',
    aspectRatio: '1 / 1',
    isPublic: true,
    likes: 156,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 540
  },
  {
    id: 'post-19',
    authorId: 'Design_User',
    title: '海報排版參考靈感',
    description: '資訊層級與圖像裁切比例。',
    tags: ['#排版參考', '#設計'],
    imageUrl: '/wallpaper/wp-19.jpg',
    aspectRatio: '4 / 5',
    isPublic: true,
    likes: 192,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 570
  },
  {
    id: 'post-20',
    authorId: 'Art_User',
    title: '角色造型剪影設計',
    description: '廓形記憶點與飾品細節。',
    tags: ['#角色設計', '#插畫'],
    imageUrl: '/wallpaper/wp-20.jpg',
    aspectRatio: '4 / 3',
    isPublic: true,
    likes: 141,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 600
  },
  {
    id: 'post-21',
    authorId: 'Design_User',
    title: '光影層次進階習作',
    description: '環境光遮蔽與反射光計算。',
    tags: ['#光影參考', '#手繪'],
    imageUrl: '/wallpaper/wp-21.jpg',
    aspectRatio: '3 / 4',
    isPublic: true,
    likes: 168,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 630
  },
  {
    id: 'post-22',
    authorId: 'Art_User',
    title: '透視構圖張力練習',
    description: '仰視視角與動態線條。',
    tags: ['#透視構圖', '#插畫'],
    imageUrl: '/wallpaper/wp-22.jpg',
    aspectRatio: '4 / 3',
    isPublic: true,
    likes: 135,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 660
  },
  {
    id: 'post-23',
    authorId: 'ID_1144A019',
    title: '個人作品集主視覺習作',
    description: '色彩情緒與版面均衡練習。',
    tags: ['#設計', '#排版'],
    imageUrl: '/wallpaper/wp-23.jpg',
    aspectRatio: '4 / 5',
    isPublic: true,
    likes: 165,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 720
  },
  {
    id: 'post-24',
    authorId: 'ID_1144A019',
    title: '光影與背景練習作品',
    description: '環境氣氛營造與細節刻畫。',
    tags: ['#手繪', '#背景練習', '#透視構圖'],
    imageUrl: '/wallpaper/wp-24.jpg',
    aspectRatio: '4 / 3',
    isPublic: true,
    likes: 93,
    likedBy: [],
    comments: [],
    createdAt: Date.now() - 1000 * 60 * 840
  }
];
