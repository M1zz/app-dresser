// data.js — Shared data constants
window.TH=[
  {name:'Indigo',pri:'#6366f1',sec:'#818cf8',bg:'#0f0f1a',card:'rgba(99,102,241,.12)',btn:'#fff',sw:'indigo',sw2:'.indigo.opacity(0.6)'},
  {name:'Ocean',pri:'#0ea5e9',sec:'#38bdf8',bg:'#0a1628',card:'rgba(14,165,233,.12)',btn:'#fff',sw:'blue',sw2:'.cyan'},
  {name:'Emerald',pri:'#10b981',sec:'#34d399',bg:'#0a1a14',card:'rgba(16,185,129,.12)',btn:'#fff',sw:'green',sw2:'.mint'},
  {name:'Rose',pri:'#f43f5e',sec:'#fb7185',bg:'#1a0a10',card:'rgba(244,63,94,.12)',btn:'#fff',sw:'pink',sw2:'.red.opacity(0.7)'},
  {name:'Amber',pri:'#f59e0b',sec:'#fbbf24',bg:'#1a1408',card:'rgba(245,158,11,.12)',btn:'#000',sw:'orange',sw2:'.yellow'},
  {name:'Violet',pri:'#8b5cf6',sec:'#a78bfa',bg:'#120f1e',card:'rgba(139,92,246,.12)',btn:'#fff',sw:'purple',sw2:'.purple.opacity(0.6)'},
  {name:'Cyan',pri:'#06b6d4',sec:'#22d3ee',bg:'#081820',card:'rgba(6,182,212,.12)',btn:'#000',sw:'cyan',sw2:'.teal'},
  {name:'Fuchsia',pri:'#d946ef',sec:'#e879f9',bg:'#1a0a1e',card:'rgba(217,70,239,.12)',btn:'#fff',sw:'.purple',sw2:'.pink'},
];
window.TPL=[
  {id:'appstore',name:'앱스토어',desc:'배너 + 앱 리스트',emoji:'🏪'},
  {id:'social',name:'소셜 피드',desc:'프로필 + 스토리 + 피드',emoji:'👥'},
  {id:'music',name:'뮤직',desc:'나우 플레잉 + 리스트',emoji:'🎵'},
  {id:'weather',name:'날씨',desc:'온도 + 시간별 예보',emoji:'🌤'},
  {id:'fitness',name:'피트니스',desc:'활동 링 + 운동',emoji:'💪'},
  {id:'chat',name:'메신저',desc:'대화 목록',emoji:'💬'},
  {id:'shop',name:'쇼핑',desc:'프로모 + 상품 그리드',emoji:'🛒'},
  {id:'news',name:'뉴스',desc:'카테고리 + 아티클',emoji:'📰'},
  {id:'settings',name:'설정',desc:'iOS 설정 화면',emoji:'⚙️'},
  {id:'dashboard',name:'대시보드',desc:'통계 카드 그리드',emoji:'📊'},
  {id:'calendar',name:'캘린더',desc:'월간 달력 + 일정',emoji:'📅'},
  {id:'gallery',name:'포토 갤러리',desc:'사진 그리드 + 앨범',emoji:'🖼'},
  {id:'map',name:'지도',desc:'맵뷰 + 장소 리스트',emoji:'🗺'},
  {id:'finance',name:'금융',desc:'잔액 + 거래 내역',emoji:'💳'},
  {id:'podcast',name:'팟캐스트',desc:'에피소드 + 플레이어',emoji:'🎙'},
  {id:'recipe',name:'레시피',desc:'요리 카드 + 재료',emoji:'🍳'},
  {id:'travel',name:'여행',desc:'여행지 카드 + 일정',emoji:'✈️'},
  {id:'todo',name:'할 일',desc:'체크리스트 + 카테고리',emoji:'✅'},
  {id:'video',name:'비디오',desc:'영상 피드 + 채널',emoji:'🎬'},
  {id:'profile',name:'프로필',desc:'마이페이지 + 메뉴',emoji:'👤'},
];
window.TABCFG=[
  {id:'5tab',name:'5탭',icons:['🏠','🔍','➕','🔔','👤'],sf:['house.fill','magnifyingglass','plus.circle.fill','bell.fill','person.fill'],labels:['Home','Search','Add','Alerts','Profile'],def:['appstore','social','music','chat','settings']},
  {id:'4tab',name:'4탭',icons:['🏠','🧭','📦','👤'],sf:['house.fill','safari.fill','archivebox.fill','person.fill'],labels:['Home','Explore','Archive','Profile'],def:['appstore','news','shop','settings']},
  {id:'3tab',name:'3탭',icons:['🏠','📰','⚙️'],sf:['house.fill','newspaper.fill','gearshape.fill'],labels:['Home','Feed','Settings'],def:['appstore','news','settings']},
  {id:'notab',name:'없음',icons:[],sf:[],labels:[],def:['appstore']},
];
window.ICONS=['🚀','📱','🎵','🛒','💬','📷','🗺️','💡','🎮','📊','☁️','❤️','🔐','📚','🍕','⭐'];
window.LBL=['홈','탐색','추가','알림','설정','보관','피드','프로필'];
window.state={theme:0,tabStyle:'5tab',activeTab:0,tabLayouts:{0:'appstore',1:'social',2:'music',3:'chat',4:'settings'},icon:'🚀',appName:'My App'};
