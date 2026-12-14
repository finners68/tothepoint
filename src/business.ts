// Everything a customer sees about the business lives here.
// Replace the sample contact details before going live.

export interface Business {
  name: string;
  tagline: string;
  phone: { display: string; dial: string };
  email: string;
  hours: string;
  /** Set to true once the details above are real; hides the "sample details" note. */
  detailsAreReal: boolean;
}

export const business: Business = {
  name: 'To The Point',
  tagline: 'Stoneworks & Landscaping',
  phone: { display: '(555) 014-2280', dial: '+15550142280' },
  email: 'hello@tothepointstoneworks.com',
  hours: 'Mon–Sat, 7am–6pm',
  detailsAreReal: false,
};

export const fullName = `${business.name} ${business.tagline}`;
