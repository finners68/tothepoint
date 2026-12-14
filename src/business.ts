// Everything a customer sees about the business lives here.

export interface Business {
  name: string;
  tagline: string;
  area: string;
  phone: { display: string; dial: string; contact: string };
  /** Optional: when set, the quote form sends by email; otherwise it prepares a text message to the phone above. */
  email?: string;
  /** Optional: full link to the Facebook page, e.g. https://www.facebook.com/... */
  facebook?: string;
}

export const business: Business = {
  name: 'To The Point',
  tagline: 'Stonework & Landscaping',
  area: 'North Wales',
  phone: { display: '07899 153487', dial: '+447899153487', contact: 'Tom' },
  email: 'tothepointstonework@gmail.com',
  facebook: undefined,
};

export const fullName = `${business.name} ${business.tagline}`;
