// All images are real Unsplash photographs. SmartImage swaps to FALLBACKS if any URL fails to load.
export const img = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export const FALLBACKS = [
  img('1507679799987-c73779587ccf'),
  img('1489987707025-afc232f7ea0f'),
  img('1441984904996-e0b6ba687e04'),
  img('1594938298603-c8148c4dae35'),
  img('1521572163474-6864f9cf17ab'),
  img('1542272604-787c3835535d'),
];

export const HERO = {
  main: img('1507679799987-c73779587ccf', 1400),
  side: img('1594938298603-c8148c4dae35', 900),
};
export const SECTION_IMAGES = {
  intro: img('1556905055-8f358a7a47b2', 1000),
  introSmall: img('1489987707025-afc232f7ea0f', 700),
  aboutHero: img('1441984904996-e0b6ba687e04', 1600),
  story: img('1558171813-4c088753af8f', 1000),
  philosophy: img('1617137968427-85924c800a22', 1000),
  fitting: img('1488161628813-04466f872be2', 1000),
  contact: img('1552374196-1ab2a1c593e8', 1600),
};
