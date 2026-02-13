
import { Stage, Upgrade, Achievement, GameState, Language } from './types';

// --- TRANSLATIONS ---
export const TRANSLATIONS: Record<string, Record<Language, string>> = {
  // UI General
  'ui.buy': { pt: 'Comprar', en: 'Buy', es: 'Comprar' },
  'ui.perClick': { pt: 'clique', en: 'click', es: 'clic' },
  'ui.perSec': { pt: '/seg', en: '/sec', es: '/seg' },
  'ui.loading': { pt: 'Carregando...', en: 'Loading...', es: 'Cargando...' },
  'ui.play': { pt: 'JOGAR', en: 'PLAY', es: 'JUGAR' },
  'ui.click': { pt: 'Click!', en: 'Click!', es: '¡Clic!' },
  'ui.tapToStart': { pt: 'Toque para começar', en: 'Tap to start', es: 'Toca para empezar' },
  'ui.producedBy': { pt: 'Produzido por', en: 'Produced by', es: 'Producido por' },
  'ui.loadingRes': { pt: 'Carregando recursos...', en: 'Loading resources...', es: 'Cargando recursos...' },
  'ui.soon': { pt: 'Em breve...', en: 'Coming soon...', es: 'Próximamente...' },
  
  // Headers
  'header.next': { pt: 'Próximo:', en: 'Next:', es: 'Siguiente:' },
  
  // Tabs
  'tab.equipment': { pt: 'Equipamento', en: 'Equipment', es: 'Equipo' },
  'tab.lifestyle': { pt: 'Propriedades', en: 'Properties', es: 'Propiedades' },
  'tab.style': { pt: 'Estilo', en: 'Style', es: 'Estilo' },

  // Settings Modal
  'settings.title': { pt: 'Configurações', en: 'Settings', es: 'Ajustes' },
  'settings.language': { pt: 'Idioma', en: 'Language', es: 'Idioma' },
  'settings.audio': { pt: 'Áudio', en: 'Audio', es: 'Audio' },
  'settings.music': { pt: 'Música', en: 'Music', es: 'Música' },
  'settings.sfx': { pt: 'Efeitos Sonoros', en: 'Sound Effects', es: 'Efectos de Sonido' },
  'settings.reset': { pt: 'Resetar Jogo', en: 'Reset Game', es: 'Reiniciar Juego' },

  // Prestige Modal
  'prestige.title': { pt: 'Mapa da Fama', en: 'Fame Map', es: 'Mapa de Fama' },
  'prestige.desc': { 
    pt: 'Mude de cidade para reiniciar sua carreira com mais experiência!',
    en: 'Move to a new city to restart your career with more experience!',
    es: '¡Múdate a una nueva ciudad para reiniciar tu carrera con más experiencia!'
  },
  'prestige.current': { pt: 'Multiplicador Atual', en: 'Current Multiplier', es: 'Multiplicador Actual' },
  'prestige.new': { pt: 'Novo Multiplicador', en: 'New Multiplier', es: 'Nuevo Multiplicador' },
  'prestige.button': { pt: 'Viajar e Renascer', en: 'Travel & Reborn', es: 'Viajar y Renacer' },
  'prestige.warning': { 
    pt: 'Você perderá dinheiro e upgrades, mas manterá Diamantes e Conquistas.',
    en: 'You will lose money and upgrades, but keep Diamonds and Achievements.',
    es: 'Perderás dinero y mejoras, pero mantendrás Diamantes y Logros.'
  },
  'prestige.locked': { pt: '(Ganhe mais dinheiro para viajar)', en: '(Earn more money to travel)', es: '(Gana más dinero para viajar)' },

  // Achievements Modal
  'achievements.title': { pt: 'Conquistas', en: 'Achievements', es: 'Logros' },
  'achievements.locked': { pt: 'Bloqueado', en: 'Locked', es: 'Bloqueado' },

  // Tutorial
  'tutorial.0.title': { pt: 'E aí, parça!', en: 'Hey, buddy!', es: '¡Hola, amigo!' },
  'tutorial.0.text': { pt: 'Tô cansado de ser pobre! Vou virar o maior Vlogger desse mundo. Mas preciso da sua ajuda pra começar.', en: 'I\'m tired of being broke! I\'m gonna be the world\'s biggest Vlogger. But I need your help to start.', es: '¡Estoy cansado de ser pobre! Voy a ser el Vlogger más grande del mundo. Pero necesito tu ayuda para empezar.' },
  'tutorial.0.btn': { pt: 'Tamo junto!', en: 'Let\'s go!', es: '¡Vamos!' },

  'tutorial.1.bubble': { pt: 'Toque na tela pra gravar vídeos e ganhar uma grana!', en: 'Tap the screen to record videos and earn cash!', es: '¡Toca la pantalla para grabar videos y ganar dinero!' },
  
  'tutorial.2.bubble': { pt: 'Meu celular tá um lixo. Compra aquele ali pra melhorar a qualidade!', en: 'My phone is trash. Buy that one to improve quality!', es: 'Mi celular es basura. ¡Compra ese para mejorar la calidad!' },
  
  'tutorial.3.title': { pt: 'Boa!', en: 'Nice!', es: '¡Bien!' },
  'tutorial.3.text': { pt: 'Clicar cansa, né? Pra ficar rico de verdade, a gente precisa que os vídeos rendam sozinhos.', en: 'Clicking is tiring, right? To get real rich, we need videos to earn automatically.', es: 'Hacer clic cansa, ¿verdad? Para ser rico de verdad, necesitamos que los videos ganen solos.' },
  'tutorial.3.btn': { pt: 'Como faz isso?', en: 'How?', es: '¿Cómo?' },

  'tutorial.4.bubble': { pt: 'Muda pra aba de Propriedades!', en: 'Switch to Properties tab!', es: '¡Cambia a la pestaña Propiedades!' },
  
  'tutorial.5.bubble': { pt: 'Essa iluminação vai deixar tudo pro! Compra aí.', en: 'This lighting will make it pro! Buy it.', es: '¡Esta iluminación lo hará pro! Cómprala.' },

  'tutorial.6.title': { pt: 'Agora sim!', en: 'Awesome!', es: '¡Genial!' },
  'tutorial.6.text1': { pt: 'Agora o dinheiro entra automático!', en: 'Now money comes in automatically!', es: '¡Ahora el dinero entra automáticamente!' },
  'tutorial.6.text2': { pt: 'Continue melhorando seu equipamento, sua casa e seu estilo pra gente sair dessa vida!', en: 'Keep upgrading your gear, house and style so we can get out of this life!', es: '¡Sigue mejorando tu equipo, casa y estilo para salir de esta vida!' },
  'tutorial.6.btn': { pt: 'Partiu Fama!', en: 'To Fame!', es: '¡A la Fama!' },
};

export const TIPS: Record<Language, string>[] = [
  { 
    pt: "Dica: Melhore sua câmera para ganhar mais curtidas por clique!",
    en: "Tip: Upgrade your camera to earn more likes per click!",
    es: "Consejo: ¡Mejora tu cámara para ganar más 'me gusta' por clic!"
  },
  {
    pt: "Dica: Roupas novas aumentam seu estilo e seus ganhos.",
    en: "Tip: New clothes increase your style and earnings.",
    es: "Consejo: La ropa nueva aumenta tu estilo y tus ganancias."
  },
  {
    pt: "Dica: Você continua ganhando dinheiro mesmo com o jogo fechado.",
    en: "Tip: You keep earning money even when the game is closed.",
    es: "Consejo: Sigues ganando dinero incluso con el juego cerrado."
  },
  {
    pt: "Dica: Mude de casa para desbloquear equipamentos profissionais.",
    en: "Tip: Move houses to unlock professional equipment.",
    es: "Consejo: Múdate de casa para desbloquear equipo profesional."
  },
  {
    pt: "Dica: O público adora colaborações com outros Youtubers!",
    en: "Tip: The audience loves collaborations with other Youtubers!",
    es: "Consejo: ¡Al público le encantan las colaboraciones con otros Youtubers!"
  },
  {
    pt: "Dica: Invista em marketing para acelerar seu crescimento.",
    en: "Tip: Invest in marketing to accelerate your growth.",
    es: "Consejo: Invierte en marketing para acelerar tu crecimiento."
  }
];

export const STAGES: Stage[] = [
  {
    id: 0,
    name: { pt: "Calçada da Rua", en: "Street Sidewalk", es: "Acera de la Calle" },
    minEarnings: 0,
    bgGradient: "from-sky-300 to-sky-100",
    houseType: "box",
    description: { pt: "Vivendo numa caixa, roubando Wi-Fi do vizinho.", en: "Living in a box, stealing neighbor's Wi-Fi.", es: "Viviendo en una caja, robando Wi-Fi del vecino." }
  },
  {
    id: 1,
    name: { pt: "Barraco de Madeira", en: "Wooden Shack", es: "Choza de Madera" },
    minEarnings: 5000,
    bgGradient: "from-blue-300 to-blue-100",
    houseType: "shack",
    description: { pt: "Pelo menos tem teto (com goteiras).", en: "At least it has a roof (leaky).", es: "Al menos tiene techo (con goteras)." }
  },
  {
    id: 2,
    name: { pt: "Casa Subúrbio", en: "Suburban House", es: "Casa de Suburbios" },
    minEarnings: 50000,
    bgGradient: "from-indigo-300 to-indigo-100",
    houseType: "house",
    description: { pt: "Garagem, grama cortada e vizinhos chatos.", en: "Garage, mowed lawn and annoying neighbors.", es: "Garaje, césped cortado y vecinos molestos." }
  },
  {
    id: 3,
    name: { pt: "Mansão Viral", en: "Viral Mansion", es: "Mansión Viral" },
    minEarnings: 1000000,
    bgGradient: "from-purple-300 to-purple-100",
    houseType: "mansion",
    description: { pt: "Piscina, segurança armada e festas todo dia.", en: "Pool, armed security and parties every day.", es: "Piscina, seguridad armada y fiestas todos los días." }
  }
];

export const UPGRADES: Upgrade[] = [
  // Equipment (Blue Tab)
  {
    id: 'phone',
    name: { pt: 'Celular Quebrado', en: 'Broken Phone', es: 'Celular Roto' },
    type: 'click',
    category: 'equipment',
    baseCost: 15,
    basePower: 1,
    iconName: 'Smartphone',
    description: { pt: 'Tela trincada, mas grava.', en: 'Cracked screen, but records.', es: 'Pantalla rota, pero graba.' }
  },
  {
    id: 'mic',
    name: { pt: 'Microfone de Lapela', en: 'Lavalier Mic', es: 'Micrófono de Solapa' },
    type: 'click',
    category: 'equipment',
    baseCost: 250,
    basePower: 5,
    iconName: 'Mic',
    description: { pt: 'Menos ruído de vento.', en: 'Less wind noise.', es: 'Menos ruido de viento.' }
  },
  {
    id: 'camera',
    name: { pt: 'Câmera HD', en: 'HD Camera', es: 'Cámara HD' },
    type: 'click',
    category: 'equipment',
    baseCost: 3000,
    basePower: 25,
    iconName: 'Camera',
    description: { pt: 'Começando a parecer profissional.', en: 'Starting to look professional.', es: 'Empezando a parecer profesional.' }
  },
  {
    id: 'collab',
    name: { pt: 'Collab Youtuber', en: 'Youtuber Collab', es: 'Youtuber Collab' },
    type: 'click',
    category: 'equipment',
    baseCost: 150000,
    basePower: 500,
    iconName: 'Users',
    description: { pt: 'Fama emprestada.', en: 'Borrowed fame.', es: 'Fama prestada.' }
  },
  // Lifestyle / Passive
  {
    id: 'lighting',
    name: { pt: 'Luz de Construção', en: 'Construction Light', es: 'Luz de Obra' },
    type: 'auto',
    category: 'lifestyle',
    baseCost: 50,
    basePower: 2,
    iconName: 'Lightbulb',
    description: { pt: 'Roubada da obra ao lado.', en: 'Stolen from next door site.', es: 'Robada de la obra de al lado.' }
  },
  {
    id: 'pc',
    name: { pt: 'PC da Lan House', en: 'Cyber Cafe PC', es: 'PC de Cibercafé' },
    type: 'auto',
    category: 'lifestyle',
    baseCost: 1000,
    basePower: 15,
    iconName: 'Monitor',
    description: { pt: 'Edição lenta, mas vai.', en: 'Slow editing, but works.', es: 'Edición lenta, pero funciona.' }
  },
  {
    id: 'editor',
    name: { pt: 'Editor Sobrinho', en: 'Nephew Editor', es: 'Editor Sobrino' },
    type: 'auto',
    category: 'lifestyle',
    baseCost: 10000,
    basePower: 80,
    iconName: 'Scissors',
    description: { pt: 'Aceita pagamento em salgado.', en: 'Accepts payment in snacks.', es: 'Acepta pago en bocadillos.' }
  },
  {
    id: 'marketing',
    name: { pt: 'Tráfego Pago', en: 'Paid Traffic', es: 'Tráfico de Pago' },
    type: 'auto',
    category: 'lifestyle',
    baseCost: 50000,
    basePower: 250,
    iconName: 'TrendingUp',
    description: { pt: 'Comprando visualizações.', en: 'Buying views.', es: 'Comprando vistas.' }
  },
  // Fashion
  {
    id: 'clothes_1',
    name: { pt: 'Roupa Limpa', en: 'Clean Clothes', es: 'Ropa Limpia' },
    type: 'click',
    category: 'fashion',
    baseCost: 500,
    basePower: 10,
    iconName: 'Shirt',
    description: { pt: 'Menos cheiro, mais views.', en: 'Less smell, more views.', es: 'Menos olor, más vistas.' }
  },
  {
    id: 'sunglasses',
    name: { pt: 'Óculos Escuros', en: 'Sunglasses', es: 'Gafas de Sol' },
    type: 'auto',
    category: 'fashion',
    baseCost: 2000,
    basePower: 20,
    iconName: 'Glasses',
    description: { pt: 'Estilo é tudo.', en: 'Style is everything.', es: 'El estilo lo es todo.' }
  }
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_click',
    icon: 'MousePointer2',
    title: { pt: 'Primeiro Passo', en: 'First Step', es: 'Primer Paso' },
    description: { pt: 'Clique 1 vez.', en: 'Click 1 time.', es: 'Haz clic 1 vez.' },
    condition: (s) => s.clickCount >= 1,
    reward: 1
  },
  {
    id: 'rich_1k',
    icon: 'DollarSign',
    title: { pt: 'Dinheiro no Bolso', en: 'Pocket Money', es: 'Dinero de Bolsillo' },
    description: { pt: 'Ganhe $1.000 no total.', en: 'Earn $1,000 total.', es: 'Gana $1,000 en total.' },
    condition: (s) => (s.totalEarnings + s.lifetimeEarnings) >= 1000,
    reward: 5
  },
  {
    id: 'clicker_100',
    icon: 'Zap',
    title: { pt: 'Dedo Rápido', en: 'Fast Finger', es: 'Dedo Rápido' },
    description: { pt: 'Clique 500 vezes.', en: 'Click 500 times.', es: 'Haz clic 500 veces.' },
    condition: (s) => s.clickCount >= 500,
    reward: 10
  },
  {
    id: 'upgrade_10',
    icon: 'ArrowUpCircle',
    title: { pt: 'Viciado em Compras', en: 'Shopaholic', es: 'Adicto a Compras' },
    description: { pt: 'Compre 10 upgrades.', en: 'Buy 10 upgrades.', es: 'Compra 10 mejoras.' },
    condition: (s) => Object.values(s.upgrades).reduce((a, b) => a + b, 0) >= 10,
    reward: 15
  },
  {
    id: 'millionaire',
    icon: 'Gem',
    title: { pt: 'Milionário', en: 'Millionaire', es: 'Millonario' },
    description: { pt: 'Ganhe $1.000.000 total.', en: 'Earn $1M total.', es: 'Gana $1M en total.' },
    condition: (s) => (s.totalEarnings + s.lifetimeEarnings) >= 1000000,
    reward: 50
  }
];

export const INITIAL_STATE: GameState = {
  money: 0,
  diamonds: 5,
  totalEarnings: 0,
  lifetimeEarnings: 0,
  clickCount: 0,
  startTime: Date.now(),
  upgrades: {},
  tutorialStep: 0,
  prestigeMultiplier: 1.0,
  unlockedAchievements: [],
  settings: {
    language: 'pt',
    musicEnabled: true,
    sfxEnabled: true
  }
};
