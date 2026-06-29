export type Lesson = {
  id: string;
  moduleId: string;
  title: string;
  duration: string;
  summary: string;
  notes: string[];
};

export type Module = {
  id: string;
  index: number;
  title: string;
  subtitle: string;
  lessons: Lesson[];
};

export const modules: Module[] = [
  {
    id: 'm1',
    index: 1,
    title: 'Foundations of Agave',
    subtitle: 'Botany, terroir & the spirit categories',
    lessons: [
      { id: 'l1', moduleId: 'm1', title: 'The Agave Plant: 200 Species, One Soul', duration: '14 min', summary: 'Why agave is not a cactus — and why that matters to flavor.', notes: ['Agave is a succulent in the Asparagaceae family, closer to lilies than cactus.', 'There are ~200 species; fewer than a dozen are used commercially.', 'Maturation takes 6–35 years depending on species and altitude.', 'The piña (heart) is harvested when the plant is ready to flower.'] },
      { id: 'l2', moduleId: 'm1', title: 'Terroir: Highlands vs. Lowlands', duration: '11 min', summary: 'How soil, altitude and climate shape the final glass.', notes: ['Highland (Los Altos) agave skews sweeter and fruitier.', 'Lowland (Valles) agave leans earthy, mineral, herbaceous.', 'Volcanic soils contribute distinct mineral signatures.'] },
      { id: 'l3', moduleId: 'm1', title: 'The Five Categories', duration: '17 min', summary: 'Tequila, mezcal, raicilla, sotol, bacanora — defined.', notes: ['Tequila: blue Weber agave, regulated denomination of origin.', 'Mezcal: any approved agave, traditionally pit-roasted.', 'Sotol is technically not agave — it is Dasylirion.', 'Raicilla and bacanora are emerging protected categories.'] },
      { id: 'l4', moduleId: 'm1', title: 'Reading a Label Like a Pro', duration: '9 min', summary: 'NOM numbers, additives, and what "100% agave" really means.', notes: ['The NOM number identifies the distillery, not the brand.', 'Look for "additive-free" certifications.', 'Diffuser-made products are legal but lower craft.'] },
    ],
  },
  {
    id: 'm2',
    index: 2,
    title: 'Production & Craft',
    subtitle: 'From jima to bottle',
    lessons: [
      { id: 'l5', moduleId: 'm2', title: 'Harvest: The Art of the Jima', duration: '12 min', summary: 'The jimador, the coa, and timing the cut.', notes: ['The jimador strips leaves to expose the piña.', 'Timing the harvest at peak sugar is a craft skill.'] },
      { id: 'l6', moduleId: 'm2', title: 'Cooking: Pit, Oven & Autoclave', duration: '15 min', summary: 'How heat converts inulin into fermentable sugar.', notes: ['Pit roasting imparts the classic smoky mezcal character.', 'Brick ovens are gentler and slower.', 'Autoclaves are industrial and fast but flatter.'] },
      { id: 'l7', moduleId: 'm2', title: 'Fermentation & Wild Yeast', duration: '13 min', summary: 'Open-air fermentation and the role of native yeast.', notes: ['Wild yeast adds funk and regional identity.', 'Tank material (wood, stone, steel) shapes the profile.'] },
      { id: 'l8', moduleId: 'm2', title: 'Distillation: Copper, Clay & Cuts', duration: '16 min', summary: 'Pot stills, clay stills, and making the cut.', notes: ['Clay-pot distillation is a rare, prized tradition.', 'The heads/hearts/tails cut defines quality and safety.'] },
    ],
  },
  {
    id: 'm3',
    index: 3,
    title: 'Sensory Mastery',
    subtitle: 'Tasting, nosing & vocabulary',
    lessons: [
      { id: 'l9', moduleId: 'm3', title: 'Building a Tasting Vocabulary', duration: '14 min', summary: 'The aroma wheel for agave spirits.', notes: ['Primary, secondary and tertiary aromas.', 'Cooked agave, citrus, smoke, minerality, leather.'] },
      { id: 'l10', moduleId: 'm3', title: 'The Veladora Ritual', duration: '8 min', summary: 'How and why mezcal is served in a copita.', notes: ['Small sips, never shots.', 'Kiss it — do not gulp.'] },
      { id: 'l11', moduleId: 'm3', title: 'Identifying Flaws & Additives', duration: '12 min', summary: 'Spotting glycerin, sugar, and oak shortcuts.', notes: ['Excessive sweetness can signal additives.', 'Cloying texture often means glycerin.'] },
    ],
  },
  {
    id: 'm4',
    index: 4,
    title: 'Commerce & Sourcing',
    subtitle: 'Building a portfolio that sells',
    lessons: [
      { id: 'l12', moduleId: 'm4', title: 'Importing & Compliance 101', duration: '18 min', summary: 'TTB, COLA, three-tier system — demystified.', notes: ['The US three-tier system separates producer, distributor, retailer.', 'COLA approval is required before sale.'] },
      { id: 'l13', moduleId: 'm4', title: 'Sourcing Direct from Palenques', duration: '15 min', summary: 'Ethical sourcing and fair producer relationships.', notes: ['Pay producers fairly and transparently.', 'Single-village, single-maker storytelling sells.'] },
      { id: 'l14', moduleId: 'm4', title: 'Pricing & Positioning', duration: '13 min', summary: 'Premiumization and margin architecture.', notes: ['Scarcity and provenance justify premium pricing.', 'Know your landed cost to the penny.'] },
    ],
  },
  {
    id: 'm5',
    index: 5,
    title: 'Building Your Practice',
    subtitle: 'Consulting, programs & brand',
    lessons: [
      { id: 'l15', moduleId: 'm5', title: 'Designing a Tasting Program', duration: '16 min', summary: 'Curating flights and guided experiences.', notes: ['Sequence flights from delicate to intense.', 'Pair narrative with each pour.'] },
      { id: 'l16', moduleId: 'm5', title: 'Consulting for Restaurants & Bars', duration: '14 min', summary: 'Menu engineering and staff training.', notes: ['Train staff to sell story, not just spirit.', 'Build a back-bar that tells a regional map.'] },
      { id: 'l17', moduleId: 'm5', title: 'Your First $50k Engagement', duration: '19 min', summary: 'Scoping and closing high-ticket advisory work.', notes: ['Scope deliverables tightly.', 'Anchor on outcomes, not hours.'] },
    ],
  },
];

export const allLessons: Lesson[] = modules.flatMap((m) => m.lessons);

export function findLesson(id: string): Lesson | undefined {
  return allLessons.find((l) => l.id === id);
}

export function moduleOf(lessonId: string): Module | undefined {
  return modules.find((m) => m.lessons.some((l) => l.id === lessonId));
}

export type Resource = {
  id: string;
  title: string;
  kind: 'PDF' | 'Worksheet' | 'Deck' | 'Audio';
  size: string;
  desc: string;
};

export const resources: Resource[] = [
  { id: 'r1', title: 'The Agave Aroma Wheel', kind: 'PDF', size: '2.4 MB', desc: 'A printable sensory reference for guided tastings.' },
  { id: 'r2', title: 'Label Decoder Cheat Sheet', kind: 'PDF', size: '1.1 MB', desc: 'Decode NOM numbers, categories and certifications.' },
  { id: 'r3', title: 'Tasting Flight Worksheet', kind: 'Worksheet', size: '480 KB', desc: 'Structure and score a 5-pour guided flight.' },
  { id: 'r4', title: 'Import Compliance Checklist', kind: 'PDF', size: '900 KB', desc: 'TTB, COLA and three-tier readiness checklist.' },
  { id: 'r5', title: 'Producer Sourcing Deck', kind: 'Deck', size: '6.2 MB', desc: 'A template for evaluating palenque partners.' },
  { id: 'r6', title: 'Pronunciation Audio Guide', kind: 'Audio', size: '12 MB', desc: 'Say every category and region with confidence.' },
];
