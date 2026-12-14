export type ServiceId =
  | 'walls' | 'cockhen' | 'pillars' | 'rendering'
  | 'patios' | 'blockpaving' | 'driveways' | 'firepits' | 'fencing' | 'landscaping';

export interface Service {
  id: ServiceId;
  title: string;
  text: string;
}

export interface ServiceGroup {
  title: string;
  intro: string;
  items: Service[];
}

export const serviceGroups: ServiceGroup[] = [
  {
    title: 'Stonework',
    intro: 'Traditional stonework, built and repaired by hand.',
    items: [
      { id: 'walls', title: 'Stone wall builds and repairs', text: 'New stone walls built from scratch, and fallen or bulging sections taken down and rebuilt properly.' },
      { id: 'cockhen', title: 'Cock and hen wall repairs', text: 'Loose or missing cock and hen copings, the upright stones along the top of a wall, reset and made secure.' },
      { id: 'pillars', title: 'Pillars', text: 'Stone pillars for gateways and entrances, built solid, square and plumb.' },
      { id: 'rendering', title: 'Rendering', text: 'Rendering to protect walls and outbuildings and give them a clean, even finish.' },
    ],
  },
  {
    title: 'Landscaping',
    intro: 'Hard landscaping and the jobs that pull an outdoor space together.',
    items: [
      { id: 'patios', title: 'Patios', text: 'Patios laid level on a proper base, with the right fall so water runs away.' },
      { id: 'blockpaving', title: 'Block paving', text: 'Block paved paths, patios and parking areas with neat, straight edges.' },
      { id: 'driveways', title: 'Driveways', text: 'New driveways and driveway repairs, built on a solid sub-base to last.' },
      { id: 'firepits', title: 'Fire pits and outdoor seating', text: 'Fire pits and seating areas, so you can enjoy the garden well into the evening.' },
      { id: 'fencing', title: 'Fencing builds and repairs', text: 'New fences put up, and damaged posts and panels repaired or replaced.' },
      { id: 'landscaping', title: 'General landscaping', text: 'Clearing, levelling and tidying, and the other jobs that make a garden work.' },
    ],
  },
];

export const services: Service[] = serviceGroups.flatMap((g) => g.items);

export const promises: string[] = [
  'Free, no-obligation quotes',
  'Quality workmanship',
  'Reasonable prices',
  'No job too big or small',
];

export const steps: { title: string; text: string }[] = [
  { title: 'Get in touch', text: "Give Tom a ring, send us a message or fill in the form. A rough idea of the job is plenty." },
  { title: 'We come and look', text: "We'll visit, have a look at the job and talk through what you're after." },
  { title: 'Free quote', text: 'You get a clear price for the work, with no obligation to go ahead.' },
  { title: 'We get it done', text: 'We do the job properly, at a fair price, and keep you in the loop.' },
];

export interface Person {
  name: string;
  role: string;
  text: string;
}

export const team: Person[] = [
  {
    name: 'Tom',
    role: 'Stonework specialist',
    text: "Tom has spent the last 6 years working under a master stonemason. When you ring, you'll be speaking to Tom.",
  },
  {
    name: 'Fin',
    role: 'Stonework and landscaping',
    text: 'Fin grew up working on the family farm for 10 years, and has spent the last 3 on a wide range of stonework and landscaping jobs.',
  },
];

export const stats: { value: string; label: string }[] = [
  { value: '9+', label: 'years of combined experience' },
  { value: '6', label: 'years under a master stonemason' },
  { value: '2', label: 'local lads, based in North Wales' },
];

export const faqs: { q: string; a: string }[] = [
  { q: 'How much will my job cost?', a: "Every job is different, so the best way to find out is to let us come and have a look. We'll give you a free, no-obligation quote." },
  { q: 'Do you take on small jobs?', a: "Yes. However big or small the job is, we're happy to help, from a short stretch of wall to a full patio or driveway." },
  { q: "I've only got an idea. Can I still get in touch?", a: "Of course. Whether it's a job that needs doing, something you've been putting off for a while or just an idea you'd like to talk through, we'd be more than happy to come and have a look." },
  { q: 'What is a cock and hen wall?', a: 'It\'s a traditional way of finishing the top of a stone wall, with upright coping stones set on edge, often alternating tall and short. Over time they can work loose or go missing, and we can reset or replace them.' },
  { q: 'Where do you work?', a: "We're based in North Wales and work locally. Give Tom a ring and we'll let you know if we can get to you." },
  { q: 'Who will I be speaking to?', a: "When you ring, you'll be speaking to Tom. As a small business, you deal directly with the two of us." },
];

export const workTypes: string[] = [...services.map((s) => s.title), 'Something else'];
