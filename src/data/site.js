export const SHOP = {
  name: "Malli's Tailoring Shop",
  address: 'Kopadaiamman Kovil Street, Karaikudi, Sivagangai District, Tamil Nadu, India',
  phone: '9360490927',
  whatsapp: '919360490927',
  hours: [
    { day: 'Monday – Saturday', time: '10:00 AM – 08:00 PM (edit)' },
    { day: 'Sunday', time: '10:00 AM – 02:00 PM (edit)' },
  ],
};
export const MAPS_URL = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(SHOP.address)}`;
export const MAPS_EMBED = `https://www.google.com/maps?q=${encodeURIComponent(SHOP.address)}&output=embed`;
export const waLink = (text = "Hello Malli's Tailoring Shop, I would like to enquire.") =>
  `https://wa.me/${SHOP.whatsapp}?text=${encodeURIComponent(text)}`;
// Add real URLs here to show social icons in the footer, e.g. { label: 'Instagram', url: 'https://...' }
export const SOCIALS = [];
export const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/about', label: 'About' },
  { to: '/services', label: 'Services' },
  { to: '/shop', label: 'Shop' },
  { to: '/contact', label: 'Contact' },
];
