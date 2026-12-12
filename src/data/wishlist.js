// Edit this file to update the wishlist. The page is static, so changes
// go live the next time the site is built and deployed.
//
// price (optional): shown when set
// link (optional): where to find the item
// image (optional): a file in public/images/ (e.g. 'images/sweater.jpg')
//   or a full https:// URL. Without one, the frame shows `icon` instead.
// imageFit (optional): 'contain' shows the whole picture instead of cropping
//   it to the 4:3 frame (useful for tall pictures like book covers)
// icon (optional): emoji shown in the frame when there's no image
export const wishlist = [
  {
    id: 1,
    name: 'Chatime matcha plushee',
    icon: '🧸',
    description: 'One of the Chatime matcha plushee keychains from the holiday collection.',
    category: 'Fun',
    price: '$15',
    image: 'images/chatime-matcha-plushee.png',
  },
  {
    id: 2,
    name: 'Platinum Plaisir fountain pen',
    icon: '🖋️',
    description: 'The blue Platinum Plaisir fountain pen.',
    category: 'Stationery',
    price: '$24.99',
    link: 'https://www.amazon.ca/Platinum-Plaisir-Fountain-PGB-1000-1-M/dp/B003PRRKX0?th=1',
    image: 'images/platinum-plaisir.webp',
  },
  {
    id: 3,
    name: 'Designing Data-Intensive Applications',
    icon: '📖',
    description: 'By Martin Kleppmann & Chris Riccomini, 2nd edition.',
    category: 'Books',
    price: '$83',
    link: 'https://www.amazon.ca/Designing-Data-Intensive-Applications-Reliable-Maintainable/dp/1098119061/ref=pd_lpo_d_sccl_1/146-6035442-4150648?pd_rd_w=88xf7&content-id=amzn1.sym.d3f44101-6e04-446e-916c-a6ec5616982b&pf_rd_p=d3f44101-6e04-446e-916c-a6ec5616982b&pf_rd_r=NSN2244CMGTXTTRD0MCZ&pd_rd_wg=IBYHu&pd_rd_r=8bd75caa-e9c9-4c73-980e-5bd0058dcf97&pd_rd_i=1098119061&psc=1',
    image: 'images/designing-data-intensive-applications.png',
    imageFit: 'contain',
  },
  {
    id: 4,
    name: 'Mahogany Teakwood candle',
    icon: '🕯️',
    description: 'Bath & Body Works Mahogany Teakwood Intense 3-wick candle.',
    category: 'Home',
    price: '$16',
    link: 'https://www.bathandbodyworks.ca/en/p/mahogany-teakwood-intense-3-wick-candle-028013575',
    image: 'images/mahogany-teakwood-candle.webp',
  },
  {
    id: 5,
    name: 'Soap dispenser (lotion pump)',
    icon: '🧴',
    description:
      'From Winners or HomeSense, with a strong pump that can handle thicker soaps. May be sold as a lotion pump.',
    category: 'Home',
    image: 'images/lotion-pump.png',
  },
]
