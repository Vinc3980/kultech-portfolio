export const contactEmail = 'korangvincent123@gmail.com';

export const phoneNumbers = [
  {
    display: '0249363980',
    tel: 'tel:+233249363980',
    whatsapp: 'https://wa.me/233249363980',
  },
  {
    display: '0593306215',
    tel: 'tel:+233593306215',
    whatsapp: 'https://wa.me/233593306215',
  },
];

export const emailHref = `mailto:${contactEmail}`;

export const primaryWhatsAppUrl = phoneNumbers[0].whatsapp;

export const formSubmitEndpoint = `https://formsubmit.co/ajax/${contactEmail}`;
