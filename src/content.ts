export type Lang = 'pt' | 'en';

export const IMG = {
  logo: '/assets/logo.jpg',
  heroPortrait: '/assets/poster-legado.webp',
  team: '/assets/team.jpg',
  fallen: '/assets/furia-fallen.png',
  posterLegado: '/assets/poster-legado.webp',
  posterRivals: '/assets/poster-rivals.webp',
  posterChengdu: '/assets/poster-chengdu.webp',
  marquee: [
    '/assets/furia-trophy.jpg',
    '/assets/poster-legado.webp',
    '/assets/furia-fallen.png',
    '/assets/furia-campeoes.jpg',
    '/assets/furia-p2.png',
    '/assets/poster-rivals.webp',
    '/assets/furia-p3.png',
    '/assets/poster-chengdu.webp',
    '/assets/furia-p4.png',
    '/assets/furia-vitoria.jpg',
    '/assets/furia-p5.jpg',
    '/assets/poster-rivals.webp',
    '/assets/furia-campeoes.jpg',
    '/assets/furia-p3.png',
    '/assets/poster-legado.webp',
    '/assets/furia-fallen.png',
    '/assets/furia-vitoria.jpg',
    '/assets/furia-p2.png',
    '/assets/poster-chengdu.webp',
    '/assets/furia-trophy.jpg',
    '/assets/furia-p4.png',
  ],
} as const;

type Roster = { num: string; name: string; role: string; desc: string };
type Title = {
  num: string;
  category: string;
  name: string;
  images: [string, string, string];
};

type Copy = {
  nav: string[];
  hero: { headingTop: string; headingName: string; tagline: string };
  contact: string;
  liveTitle: string;
  about: { heading: string; text: string };
  roster: { heading: string; items: Roster[] };
  titles: { heading: string; items: Title[] };
};

export const content: Record<Lang, Copy> = {
  pt: {
    nav: ['Sobre', 'Line-up', 'Conquistas', 'Contato'],
    hero: {
      headingTop: 'Somos',
      headingName: 'Fúria',
      tagline:
        'Um time de counter-strike movido pela vontade de dominar o cenário mundial e carregar o brasil no topo.',
    },
    contact: 'Fale com a gente',
    liveTitle: 'Ver Conquista',
    about: {
      heading: 'Sobre o time',
      text: 'A FURIA nasceu para desafiar os limites do CS brasileiro. Com FalleN comandando ao lado do técnico sidde, KSCERATO, yuurih, molodoy e YEKINDAR, a pantera transformou raça e disciplina em títulos internacionais. Somos mais que um time: somos uma torcida inteira jogando junto. Vamos construir algo histórico!',
    },
    roster: {
      heading: 'Line-up',
      items: [
        {
          num: '01',
          name: 'FalleN',
          role: 'IGL / AWP',
          desc: 'Líder e AWPer. Bicampeão de Major e maior nome do CS brasileiro, comanda a estratégia e a calibragem do time em cada round.',
        },
        {
          num: '02',
          name: 'KSCERATO',
          role: 'Rifler',
          desc: 'Rifler estrela. Consistência absurda e clutches decisivos que sustentam a FURIA nos momentos de maior pressão.',
        },
        {
          num: '03',
          name: 'yuurih',
          role: 'Rifler',
          desc: 'Rifler versátil. Impacto em qualquer função, do suporte ao pico de frags, sempre entregando os rounds importantes.',
        },
        {
          num: '04',
          name: 'molodoy',
          role: 'AWP',
          desc: 'Jovem AWPer. Mira precisa e sangue frio para segurar os bombsites e abrir espaço com a sniper.',
        },
        {
          num: '05',
          name: 'YEKINDAR',
          role: 'Entry Fragger',
          desc: 'Entry fragger agressivo. Abre os rounds no grito e cria a vantagem numérica para o time avançar.',
        },
      ],
    },
    titles: {
      heading: 'Conquistas',
      items: [
        {
          num: '01',
          category: 'Legado',
          name: 'O Legado de um Professor',
          images: [IMG.fallen, IMG.team, IMG.posterLegado],
        },
        {
          num: '02',
          category: 'Campeões',
          name: 'BLAST Premier Rivals — Season 2',
          images: ['/assets/furia-trophy.jpg', '/assets/furia-campeoes.jpg', IMG.posterRivals],
        },
        {
          num: '03',
          category: 'Campeões',
          name: 'IEM Chengdu 2025',
          images: ['/assets/furia-vitoria.jpg', '/assets/furia-trophy.jpg', IMG.posterChengdu],
        },
      ],
    },
  },
  en: {
    nav: ['About', 'Line-up', 'Titles', 'Contact'],
    hero: {
      headingTop: 'We are',
      headingName: 'Fúria',
      tagline:
        'A counter-strike team driven by the will to dominate the world stage and carry brazil to the top.',
    },
    contact: 'Get in touch',
    liveTitle: 'View Title',
    about: {
      heading: 'About us',
      text: "FURIA was born to push the limits of Brazilian CS. With FalleN leading alongside coach sidde, KSCERATO, yuurih, molodoy and YEKINDAR, the panther turned grit and discipline into international trophies. We are more than a team: we are an entire crowd playing together. Let's build something historic!",
    },
    roster: {
      heading: 'Line-up',
      items: [
        {
          num: '01',
          name: 'FalleN',
          role: 'IGL / AWP',
          desc: 'Leader and AWPer. Two-time Major champion and the biggest name in Brazilian CS, he runs the strategy and calibrates the team every round.',
        },
        {
          num: '02',
          name: 'KSCERATO',
          role: 'Rifler',
          desc: 'Star rifler. Absurd consistency and decisive clutches that hold FURIA together under the highest pressure.',
        },
        {
          num: '03',
          name: 'yuurih',
          role: 'Rifler',
          desc: 'Versatile rifler. Impact in any role, from support to fragging peak, always delivering the important rounds.',
        },
        {
          num: '04',
          name: 'molodoy',
          role: 'AWP',
          desc: 'Young AWPer. Sharp aim and cold blood to hold the bombsites and open space with the sniper.',
        },
        {
          num: '05',
          name: 'YEKINDAR',
          role: 'Entry Fragger',
          desc: 'Aggressive entry fragger. Opens the rounds head-on and creates the man advantage for the team to push.',
        },
      ],
    },
    titles: {
      heading: 'Titles',
      items: [
        {
          num: '01',
          category: 'Legacy',
          name: "A Professor's Legacy",
          images: [IMG.fallen, IMG.team, IMG.posterLegado],
        },
        {
          num: '02',
          category: 'Champions',
          name: 'BLAST Premier Rivals — Season 2',
          images: ['/assets/furia-trophy.jpg', '/assets/furia-campeoes.jpg', IMG.posterRivals],
        },
        {
          num: '03',
          category: 'Champions',
          name: 'IEM Chengdu 2025',
          images: ['/assets/furia-vitoria.jpg', '/assets/furia-trophy.jpg', IMG.posterChengdu],
        },
      ],
    },
  },
};
