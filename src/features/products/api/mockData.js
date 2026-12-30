const img = (name) => [`/images/products/${name}.svg`, `/images/products/${name}-detail.svg`];

export const categories = [
  { id: '1', name: 'Kitchen', slug: 'kitchen', image: '/images/products/kettle.svg' },
  { id: '2', name: 'Desk', slug: 'desk', image: '/images/products/lamp.svg' },
  { id: '3', name: 'Bags', slug: 'bags', image: '/images/products/backpack.svg' },
  { id: '4', name: 'Audio', slug: 'audio', image: '/images/products/headphones.svg' },
];

const row = (id, categoryId, image, name, price, stock, rating, reviewCount, shortDescription, description, reviews = []) => ({
  id: String(id), categoryId, images: img(image), name, price, stock, rating, reviewCount,
  shortDescription, description, reviews,
});

export const products = [
  row(1, '1', 'mug', 'Stoneware mug', 14, 42, 4.6, 38, 'A 350 ml mug with a wide handle.',
    'Glazed stoneware that holds 350 ml. The handle fits three fingers, and the base is wide enough to stay put on a crowded desk.\n\nDishwasher and microwave safe.',
    [
      { id: 'r1', author: 'Sample reviewer A', rating: 5, comment: 'Good weight, and the handle is comfortable.' },
      { id: 'r2', author: 'Sample reviewer B', rating: 4, comment: 'Slightly smaller than I expected, but well made.' },
    ]),
  row(2, '1', 'kettle', 'Stovetop kettle', 48, 12, 4.4, 21, 'A 1.5 litre enamel kettle that whistles.',
    'Enamelled steel kettle with a 1.5 litre capacity. It whistles when the water boils.\n\nWorks on gas, electric and induction hobs.'),
  row(3, '1', 'board', 'Oak chopping board', 32, 25, 4.8, 54, 'Solid oak, 40 by 25 cm, with a hanging hole.',
    'Cut from solid oak and finished with food-safe oil. Measures 40 by 25 cm and hangs from the hole in the handle.\n\nWash by hand and oil it every few months.'),
  row(4, '1', 'pan', 'Cast iron pan', 56, 8, 4.7, 67, 'A 26 cm pan, seasoned and ready to use.',
    'A 26 cm cast iron pan that arrives seasoned. Moves from hob to oven and holds its heat for a long time.\n\nWeighs 2.3 kg.'),
  row(5, '2', 'notebook', 'Dotted notebook', 12, 120, 4.5, 89, '160 dotted pages that lie flat.',
    'An A5 notebook with 160 dotted pages and thread-sewn binding, so it lies flat from the first page to the last.\n\n100 gsm paper.'),
  row(6, '2', 'lamp', 'Swing arm lamp', 64, 15, 4.3, 32, 'A dimmable desk lamp with a jointed arm.',
    'A steel desk lamp with a two-joint arm that reaches 60 cm. Three brightness levels, controlled from the base.\n\nLED bulb included.'),
  row(7, '2', 'pens', 'Gel pen set', 9, 200, 4.2, 112, 'Three 0.5 mm pens in blue, pink and yellow.',
    'Three gel pens with 0.5 mm tips and quick-drying ink, in blue, pink and yellow.\n\nRefills are sold separately.'),
  row(8, '2', 'clock', 'Desk clock', 27, 0, 4.1, 18, 'A silent clock with an alarm.',
    'A small analogue clock with a silent sweep movement and an alarm. The dial glows for a few seconds when you tap the top.\n\nTakes one AA battery.'),
  row(9, '3', 'tote', 'Canvas tote', 22, 75, 4.6, 73, 'Heavy cotton with an inside pocket.',
    'A 16 oz cotton canvas tote with long shoulder straps and one inside pocket for keys and a phone.\n\nHolds up to 12 kg.'),
  row(10, '3', 'backpack', 'Everyday backpack', 78, 19, 4.7, 95, 'An 18 litre pack with a laptop sleeve.',
    'An 18 litre backpack with a padded sleeve for laptops up to 15 inches, a front pocket and two side pockets.\n\nMade from water-resistant recycled polyester.'),
  row(11, '3', 'pouch', 'Zip pouch', 11, 64, 4.0, 26, 'Keeps cables and chargers in one place.',
    'A flat zip pouch, 20 by 13 cm, for cables, chargers, pens or make-up. The lining wipes clean.'),
  row(12, '3', 'duffel', 'Weekend duffel', 92, 6, 4.5, 41, 'A 35 litre bag sized for cabin luggage.',
    'A 35 litre duffel with a wide opening, a separate shoe compartment and a removable shoulder strap.\n\nMeasures 50 by 28 by 25 cm.'),
  row(13, '4', 'headphones', 'Over-ear headphones', 129, 22, 4.6, 148, 'Wireless, with 30 hours of battery.',
    'Wireless over-ear headphones with noise cancelling and a 30 hour battery. The ear cushions come off for cleaning.\n\nCharges over USB-C.'),
  row(14, '4', 'speaker', 'Bluetooth speaker', 59, 31, 4.4, 77, 'A small splash-proof speaker.',
    'A portable speaker with 12 hours of battery. It is splash-proof, and two of them pair for stereo sound.\n\nCharges over USB-C.'),
  row(15, '4', 'earbuds', 'Wireless earbuds', 74, 0, 4.2, 103, 'Three tip sizes and a charging case.',
    'Lightweight earbuds with a 6 hour battery and a case that holds three more charges.\n\nComes with small, medium and large tips.'),
  row(16, '4', 'radio', 'Tabletop radio', 85, 9, null, 0, 'FM and Bluetooth in one simple box.',
    'A tabletop radio with FM and Bluetooth, one tuning dial and one volume dial. Saves up to five stations.\n\nRuns on mains power.'),
];
