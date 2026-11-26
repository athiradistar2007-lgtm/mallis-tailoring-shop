import { img } from './images';

export const categories = ['Shirts', 'T-shirts', 'Formal Pants', 'Jeans', "Traditional Men's Wear", 'Belts', 'Wallets', "Men's Accessories"];
const TOP = ['S', 'M', 'L', 'XL', 'XXL'];
const WAIST = ['28', '30', '32', '34', '36', '38'];

const P = (id, name, category, price, a, b, description, sizes = []) => ({
  id, name, category, price, sizes, description,
  image: img(a, 800),
  images: [img(a, 1100), img(b, 1100)],
});

export const products = [
  P('classic-white-formal-shirt', 'Classic White Formal Shirt', 'Shirts', 899, '1602810318383-e386cc2a3ccf', '1596755094514-f87e34085b2c', 'A crisp cotton-blend formal shirt with a structured collar, suited to office and occasions.', TOP),
  P('sky-blue-oxford-shirt', 'Sky Blue Oxford Shirt', 'Shirts', 999, '1596755094514-f87e34085b2c', '1603252109303-2751441dd157', 'Textured oxford weave in a calm sky blue. Smart enough for work, easy enough for weekends.', TOP),
  P('striped-casual-shirt', 'Striped Casual Shirt', 'Shirts', 849, '1603252109303-2751441dd157', '1602810318383-e386cc2a3ccf', 'A light striped shirt with a relaxed collar for everyday wear.', TOP),
  P('plain-crew-tshirt', 'Plain Crew Neck T-shirt', 'T-shirts', 399, '1521572163474-6864f9cf17ab', '1583743814966-8936f5b7be1a', 'Soft combed cotton crew neck in a clean, versatile shade.', TOP),
  P('everyday-cotton-tshirt', 'Everyday Cotton T-shirt', 'T-shirts', 449, '1583743814966-8936f5b7be1a', '1618354691373-d851c5c3a990', 'Comfortable regular-fit tee that holds its shape after washing.', TOP),
  P('polo-tshirt', 'Classic Polo T-shirt', 'T-shirts', 599, '1618354691373-d851c5c3a990', '1521572163474-6864f9cf17ab', 'A neat polo with a ribbed collar, good for smart casual days.', TOP),
  P('charcoal-formal-pant', 'Charcoal Formal Trousers', 'Formal Pants', 1199, '1473966968600-fa801b869a1a', '1594938298603-c8148c4dae35', 'Tailored-look trousers in charcoal with a clean drape and comfortable waist.', WAIST),
  P('navy-slim-formal-pant', 'Navy Slim Fit Trousers', 'Formal Pants', 1299, '1594938298603-c8148c4dae35', '1593030761757-71fae45fa0e7', 'A slim cut in deep navy that pairs with both light and dark shirts.', WAIST),
  P('beige-regular-pant', 'Beige Regular Fit Pants', 'Formal Pants', 1099, '1593030761757-71fae45fa0e7', '1473966968600-fa801b869a1a', 'Light beige pants with a relaxed regular fit for warm days.', WAIST),
  P('classic-blue-jeans', 'Classic Blue Jeans', 'Jeans', 1399, '1542272604-787c3835535d', '1541099649105-f69ad21f3246', 'Mid-blue straight jeans with durable stitching and a dependable fit.', WAIST),
  P('dark-slim-jeans', 'Dark Wash Slim Jeans', 'Jeans', 1499, '1541099649105-f69ad21f3246', '1604176354204-9268737828e4', 'Dark indigo slim jeans with a little stretch for comfort.', WAIST),
  P('relaxed-black-jeans', 'Relaxed Black Jeans', 'Jeans', 1349, '1604176354204-9268737828e4', '1542272604-787c3835535d', 'Black relaxed-fit jeans that work with almost any top.', WAIST),
  P('cotton-kurta', 'Cotton Kurta', "Traditional Men's Wear", 1299, '1583391733956-6c78276477e2', '1610030469983-98e550d6193c', 'A breathable cotton kurta for festivals and family functions.', TOP),
  P('festive-kurta-set', 'Festive Kurta Set', "Traditional Men's Wear", 2199, '1610030469983-98e550d6193c', '1617627143750-d86bc21e42bb', 'Kurta with matching bottom, elegant for weddings and celebrations.', TOP),
  P('shirt-veshti-set', 'Shirt and Veshti Set', "Traditional Men's Wear", 1899, '1617627143750-d86bc21e42bb', '1583391733956-6c78276477e2', 'A traditional shirt and veshti combination for temple visits and functions.', TOP),
  P('brown-leather-belt', 'Brown Leather Belt', 'Belts', 549, '1624222247344-550fb60583dc', '1553531889-56cc480ac5cb', 'Leather belt in rich brown with a polished buckle.'),
  P('black-formal-belt', 'Black Formal Belt', 'Belts', 599, '1553531889-56cc480ac5cb', '1664286074176-5206ee5dc878', 'A slim black belt to complete formal trousers.'),
  P('casual-canvas-belt', 'Casual Canvas Belt', 'Belts', 349, '1664286074176-5206ee5dc878', '1624222247344-550fb60583dc', 'Lightweight canvas belt for casual outfits and jeans.'),
  P('tan-bifold-wallet', 'Tan Bifold Wallet', 'Wallets', 649, '1627123424574-724758594e93', '1606503825008-909a67e63c3d', 'Slim bifold wallet with card slots and a note compartment.'),
  P('black-leather-wallet', 'Black Leather Wallet', 'Wallets', 749, '1606503825008-909a67e63c3d', '1559526324-593bc073d938', 'A classic black wallet with a sturdy stitched edge.'),
  P('compact-card-holder', 'Compact Card Holder', 'Wallets', 399, '1559526324-593bc073d938', '1627123424574-724758594e93', 'Minimal card holder that fits easily in a shirt pocket.'),
  P('analog-wrist-watch', 'Analog Wrist Watch', "Men's Accessories", 1799, '1523275335684-37898b6baf30', '1511499767150-a48a237f0083', 'A clean-dial analog watch that suits formal and casual outfits.'),
  P('classic-sunglasses', 'Classic Sunglasses', "Men's Accessories", 699, '1511499767150-a48a237f0083', '1590874103328-eac38a683ce7', 'Everyday sunglasses with UV-protective lenses.'),
  P('formal-necktie', 'Formal Necktie', "Men's Accessories", 449, '1590874103328-eac38a683ce7', '1523275335684-37898b6baf30', 'A neat necktie to finish a formal shirt and trouser look.'),
];
