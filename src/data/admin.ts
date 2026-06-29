export type Member = {
  name: string;
  email: string;
  tier: 'Self-Serve' | 'Done-With-You' | 'Done-For-You';
  progress: number;
  joined: string;
};

export const members: Member[] = [
  { name: 'Daniela Reyes', email: 'daniela@altcobar.com', tier: 'Self-Serve', progress: 82, joined: 'May 12, 2026' },
  { name: 'Marcus Tran', email: 'marcus@vinoimports.co', tier: 'Done-With-You', progress: 45, joined: 'May 28, 2026' },
  { name: 'Sofía Ldomeli', email: 'sofia@casa-l.com', tier: 'Self-Serve', progress: 100, joined: 'Apr 3, 2026' },
  { name: 'James Okafor', email: 'james@thirdcoast.bar', tier: 'Self-Serve', progress: 24, joined: 'Jun 9, 2026' },
  { name: 'Priya Nair', email: 'priya@agavehouse.in', tier: 'Done-For-You', progress: 12, joined: 'Jun 18, 2026' },
  { name: 'Diego Salas', email: 'diego@palenque.mx', tier: 'Self-Serve', progress: 67, joined: 'May 2, 2026' },
  { name: 'Hannah Berg', email: 'hannah@northbar.se', tier: 'Done-With-You', progress: 58, joined: 'Apr 21, 2026' },
];

export type Application = {
  company: string;
  contact: string;
  tier: 'Done-With-You' | 'Done-For-You';
  budget: string;
  status: 'New' | 'Reviewing' | 'Accepted';
  date: string;
};

export const applications: Application[] = [
  { company: 'Casa del Valle', contact: 'Jane Mezcalera', tier: 'Done-With-You', budget: '$50k–$100k', status: 'New', date: 'Jun 27' },
  { company: 'Coastal Spirits Group', contact: 'Tom Riley', tier: 'Done-For-You', budget: '$200k–$500k', status: 'New', date: 'Jun 26' },
  { company: 'Maguey & Co.', contact: 'Lena Park', tier: 'Done-With-You', budget: '$100k–$200k', status: 'Reviewing', date: 'Jun 22' },
  { company: 'Highline Hospitality', contact: 'Omar Faizal', tier: 'Done-For-You', budget: '$500k+', status: 'Reviewing', date: 'Jun 19' },
  { company: 'Terra Roja Imports', contact: 'Bianca Cruz', tier: 'Done-With-You', budget: '$50k–$100k', status: 'Accepted', date: 'Jun 14' },
];

export const revenue = {
  total: 412500,
  mrr: 28500,
  members: 147,
  enrollments: 134,
  // 8 months of bookings ($k)
  monthly: [
    { m: 'Nov', v: 18 },
    { m: 'Dec', v: 24 },
    { m: 'Jan', v: 31 },
    { m: 'Feb', v: 29 },
    { m: 'Mar', v: 42 },
    { m: 'Apr', v: 55 },
    { m: 'May', v: 61 },
    { m: 'Jun', v: 73 },
  ],
};

export type ContentItem = { module: string; lessons: number; published: boolean };
export const contentManager: ContentItem[] = [
  { module: 'Foundations of Agave', lessons: 4, published: true },
  { module: 'Production & Craft', lessons: 4, published: true },
  { module: 'Sensory Mastery', lessons: 3, published: true },
  { module: 'Commerce & Sourcing', lessons: 3, published: true },
  { module: 'Building Your Practice', lessons: 3, published: false },
];
