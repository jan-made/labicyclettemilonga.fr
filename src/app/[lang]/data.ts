export interface MilongaDate {
  starts: Date;
  ends: Date;
  images?: {
    src: string;
    width: number;
    height: number;
    // Translation key of the alt text; defaults to `milonga.image-alt`.
    alt?: string;
  }[];
}

export const milongaDates: MilongaDate[] = [
  {
    starts: new Date(2024, 10, 17, 17, 0, 0),
    ends: new Date(2024, 10, 17, 22, 30, 0),
  },
  {
    starts: new Date(2024, 11, 7, 20, 30, 0),
    ends: new Date(2024, 11, 8, 2, 30, 0),
  },
  {
    starts: new Date(2025, 0, 11, 20, 30, 0),
    ends: new Date(2025, 0, 12, 2, 30, 0),
  },
  {
    starts: new Date(2025, 1, 15, 20, 30, 0),
    ends: new Date(2025, 1, 16, 2, 30, 0),
  },
  {
    starts: new Date(2025, 2, 15, 20, 30, 0),
    ends: new Date(2025, 2, 16, 2, 30, 0),
  },
  {
    starts: new Date(2025, 3, 19, 20, 30, 0),
    ends: new Date(2025, 3, 20, 2, 30, 0),
  },
  {
    starts: new Date(2025, 8, 20, 19, 0, 0),
    ends: new Date(2025, 8, 21, 1, 0, 0),
  },
  {
    starts: new Date(2025, 9, 4, 19, 0, 0),
    ends: new Date(2025, 9, 5, 1, 0, 0),
  },
  {
    starts: new Date(2025, 10, 8, 19, 15, 0),
    ends: new Date(2025, 10, 9, 1, 30, 0),
  },
  {
    starts: new Date(2025, 11, 13, 19, 15, 0),
    ends: new Date(2025, 11, 14, 1, 30, 0),
  },
  {
    starts: new Date(2026, 0, 17, 19, 15, 0),
    ends: new Date(2026, 0, 18, 1, 30, 0),
  },
  {
    starts: new Date(2026, 1, 7, 19, 15, 0),
    ends: new Date(2026, 1, 8, 1, 30, 0),
  },
  {
    starts: new Date(2026, 2, 14, 19, 15, 0),
    ends: new Date(2026, 2, 15, 1, 30, 0),
  },
  {
    starts: new Date(2026, 3, 18, 19, 15, 0),
    ends: new Date(2026, 3, 19, 1, 30, 0),
  },
  {
    starts: new Date(2026, 5, 28, 19, 15, 0),
    ends: new Date(2026, 5, 29, 1, 30, 0),
  },
  {
    starts: new Date(2026, 8, 12, 19, 15, 0),
    ends: new Date(2026, 8, 13, 1, 30, 0),
  },
  {
    starts: new Date(2026, 9, 3, 19, 15, 0),
    ends: new Date(2026, 9, 4, 1, 30, 0),
  },
  {
    starts: new Date(2026, 10, 7, 19, 30, 0),
    ends: new Date(2026, 10, 8, 1, 30, 0),
    images: [
      {
        src: '/img/milongas/milonga-2026-11-07.jpg',
        width: 2048,
        height: 1430,
      },
    ],
  },
  {
    starts: new Date(2026, 11, 5, 19, 30, 0),
    ends: new Date(2026, 11, 6, 1, 0, 0),
    images: [
      {
        src: '/img/milongas/milonga-2026-12-05.jpg',
        width: 1600,
        height: 1209,
      },
      {
        src: '/img/milongas/chimichurri-2026-12-program.jpg',
        width: 1299,
        height: 1299,
        alt: 'milonga.chimichurri-program-alt',
      },
    ],
  },
  {
    starts: new Date(2027, 0, 3, 18, 0, 0),
    ends: new Date(2027, 0, 3, 23, 30, 0),
    images: [
      {
        src: '/img/milongas/milonga-2027-01-03.jpg',
        width: 1599,
        height: 1381,
      },
    ],
  },
  {
    starts: new Date(2027, 1, 6, 19, 30, 0),
    ends: new Date(2027, 1, 7, 1, 30, 0),
  },
  {
    starts: new Date(2027, 2, 13, 19, 30, 0),
    ends: new Date(2027, 2, 14, 1, 30, 0),
  },
  {
    starts: new Date(2027, 3, 11, 19, 30, 0),
    ends: new Date(2027, 3, 12, 1, 30, 0),
  },
  {
    starts: new Date(2027, 4, 9, 19, 30, 0),
    ends: new Date(2027, 4, 10, 1, 30, 0),
  },
  {
    starts: new Date(2027, 5, 12, 19, 30, 0),
    ends: new Date(2027, 5, 13, 1, 30, 0),
  },
];
