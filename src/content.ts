export type ServiceId = 'walling' | 'patios' | 'pointing' | 'landscaping' | 'steps' | 'planting';

export interface Service {
  id: ServiceId;
  title: string;
  text: string;
}

export const services: Service[] = [
  { id: 'walling', title: 'Dry stone walling', text: 'New walls built and old ones rebuilt the traditional way, without mortar.' },
  { id: 'patios', title: 'Patios and paving', text: 'Natural stone and slab patios laid level on a proper base, with good drainage.' },
  { id: 'pointing', title: 'Re-pointing and repairs', text: 'Crumbling mortar raked out and renewed to keep walls and chimneys weather-tight.' },
  { id: 'landscaping', title: 'Garden landscaping', text: 'Full garden makeovers: levels, borders, lawns and features planned around how you use it.' },
  { id: 'steps', title: 'Steps, paths and edging', text: 'Stone steps, garden paths and crisp edging that tie the whole space together.' },
  { id: 'planting', title: 'Planting and turfing', text: 'New turf, bed preparation and planting to finish off the hard landscaping.' },
];

export const promises: string[] = [
  'Free, no-obligation quotes',
  'Clear written prices',
  'Site left clean and tidy',
  'Big or small jobs welcome',
];

export const steps: { title: string; text: string }[] = [
  { title: 'Get in touch', text: "Call, email or fill in the form with a rough idea of what you'd like. Photos help." },
  { title: 'Free site visit', text: 'We come and look, measure up, talk through stone choices and listen to what you want.' },
  { title: 'Written quote', text: 'A clear, itemised price and a start date. No pressure and no obligation.' },
  { title: 'Build and tidy', text: 'We do the work, keep you updated and leave the site swept and clean.' },
];

export const values: { title: string; text: string }[] = [
  { title: 'Honest advice', text: "If a repair will do instead of a rebuild, we'll tell you." },
  { title: 'Turn up when we say', text: 'We confirm dates in advance and keep you posted if weather gets in the way.' },
  { title: 'Local stone, where we can', text: 'Materials chosen to suit your home and the area around it.' },
  { title: 'One point of contact', text: "You'll speak to the person doing the work, start to finish." },
];

export const faqs: { q: string; a: string }[] = [
  { q: 'How much does a dry stone wall or patio cost?', a: "It depends on the size, the stone you choose and how easy the site is to get to. Rather than guess, we'll visit for free and give you a written, itemised price." },
  { q: 'Do you take on small jobs?', a: 'Yes. A few metres of re-pointing, a single step or a short stretch of fallen wall are all welcome. Small jobs are often how good working relationships start.' },
  { q: 'Do I need to be home while you work?', a: "Not usually. As long as we can get to the garden and have access to an outside tap, we can get on. We'll agree the details before we start." },
  { q: 'What happens if it rains?', a: "Light rain rarely stops us. For heavy rain or frost we'll pause any mortar or pointing work so it cures properly, and let you know straight away if dates need to move." },
  { q: 'Who supplies the stone and materials?', a: "We can source everything for you, ideally matching stone already on your property or common to the area. If you have reclaimed stone you'd like to reuse, we're happy to work with it." },
  { q: 'Do you clear away the waste?', a: 'Yes. Soil, rubble and offcuts are taken away and the area is swept clean when we finish.' },
];

export const workTypes: string[] = [...services.map((s) => s.title), 'Something else'];
