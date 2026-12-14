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
  /**
   * Web3Forms access key: enquiries from the form are emailed to the address this key was created for.
   * It's a public key, made to sit in website code. Without one, the form falls back to opening the visitor's email app.
   */
  web3formsKey?: string;
}

export const business: Business = {
  name: 'To The Point',
  tagline: 'Stonework & Landscaping',
  area: 'North Wales',
  phone: { display: '07899 153487', dial: '+447899153487', contact: 'Tom' },
  email: 'tothepointstonework@gmail.com',
  facebook: undefined,
  web3formsKey: '4aabf863-df8d-4b6e-8283-d1e4407fff88',
};

export const fullName = `${business.name} ${business.tagline}`;
