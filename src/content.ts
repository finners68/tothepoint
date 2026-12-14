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
      { id: 'cockhen', title: 'Cock and hen wall repairs', text: 'Loose or missing cock and hen copings, the upright stones along the top of a wall, reset and secured.' },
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
  'Fair, transparent pricing',
  'Projects of every size',
];

export const steps: { title: string; text: string }[] = [
  { title: 'Enquiry', text: 'Call, email or use the enquiry form. A brief outline of the project is all we need to get started.' },
  { title: 'Site visit', text: 'We visit at a time that suits you to assess the site and discuss your requirements.' },
  { title: 'Quotation', text: 'You receive a clear, free quote for the work, with no obligation to proceed.' },
  { title: 'Completion', text: 'We carry out the work to a high standard and keep you informed throughout.' },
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
    text: 'Tom trained and worked under a master stonemason for six years, and is the first point of contact for all enquiries.',
  },
  {
    name: 'Fin',
    role: 'Stonework & landscaping',
    text: 'Fin brings ten years of practical experience on a working family farm, and three years delivering a wide range of stonework and landscaping projects.',
  },
];

export const stats: { value: string; label: string }[] = [
  { value: '9+', label: "years' combined experience" },
  { value: '6', label: 'years trained under a master stonemason' },
  { value: '10', label: 'services, from stone walling to driveways' },
];

export const faqs: { q: string; a: string }[] = [
  { q: 'How much will my project cost?', a: 'Every project is different, depending on its size, materials and access. We visit the site and provide a free, no-obligation quote.' },
  { q: 'Do you take on smaller projects?', a: 'Yes. We take on projects of every size, from a short section of wall repair to a complete patio or driveway.' },
  { q: 'I have an idea but no firm plans. Can you help?', a: "Yes. We're happy to visit, talk through your ideas and discuss the options before you commit to anything." },
  { q: 'What is a cock and hen wall?', a: 'It\'s a traditional way of finishing the top of a stone wall, with upright coping stones set on edge, often alternating tall and short. Over time they can work loose or go missing, and we can reset or replace them.' },
  { q: 'Which areas do you cover?', a: "We're based in North Wales and work across the local area. Get in touch to confirm we cover your location." },
  { q: 'Who will I deal with?', a: 'Tom handles all enquiries, and you deal directly with the people carrying out the work, from first visit to completion.' },
];

export const workTypes: string[] = [...services.map((s) => s.title), 'Something else'];
