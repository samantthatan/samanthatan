import type { TripGallery } from '@/lib/types';

/**
 * Photo collages, keyed by a trip's `postSlug`.
 *
 * ── ADDING A DESTINATION ─────────────────────────────────────────────────────
 *   1. put the photos in a folder (HEIC and camera RAW are both fine)
 *   2. python3 scripts/import_trip_photos.py <folder> <slug>
 *   3. paste the entries it prints in here under a new gallery
 *   4. set `postSlug: '<slug>'` on the matching trip in trips.ts
 *
 * The card starts linking itself and `/travel/<slug>` starts resolving. A trip
 * without a gallery stays a card that doesn't link.
 *
 * `layout` is the same jitter as the film spread: `width` (% of column),
 * `offsetX`, `offsetY`, `rotate`. Vary them — matching widths look like a grid.
 * Order matters: photos flow down the first column, then the second.
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * ALT TEXT is accurate — written from the actual frames.
 * CAPTIONS ARE DRAFTS. They're my voice, not yours, and they don't know what
 * actually happened on any of these days. Rewrite them; short and offhand reads
 * best in the handwriting font. An empty caption just renders nothing.
 */
export const tripGalleries: TripGallery[] = [
  {
    slug: 'china',
    intro:
      'First time visiting Beijing, China! We immersed ourselves in the culture, ate LOTS of yummy food, and then went down to Guilin, China to see the beautiful karst mountains that looked straight out of Minecraft!',
    photos: [
      {
        src: '/images/travel/china/china-04.jpg',
        label: 'MUTIANYU',
        title: { top: 'The Great', bottom: 'Wall' },
        alt: 'The Great Wall snaking over forested ridges into haze, with visitors on the walkway below',
        caption: 'Conquered one of the great wonders of the world, which took over 2,000 years to build completely',
        // Portrait shot; the slot's 1.4 crop was cutting the wall's recession.
        layout: { width: 100, rotate: -1.5, aspect: 0.75 },
      },
      {
        src: '/images/travel/china/china-01.jpg',
        label: 'LONGJI',
        title: { top: 'Long Ji', bottom: 'Rice Terraces' },
        alt: 'Terraced rice fields curving across a green valley, a gondola line running along the ridge',
        caption: 'Took the gondola up to see the beautiful carved rice fields that took 600 years to carve',
        // Wide landscape; a portrait crop lost the sweep of the terraces.
        layout: { width: 100, rotate: 1.2, aspect: 1.33 },
      },
      {
        src: '/images/travel/china/china-02.jpg',
        label: 'INK CLASS',
        title: { top: 'Fan Painting', bottom: 'Workshop' },
        alt: 'An ink painting class: brushes, palettes and washes of karst mountains spread over a felt table, with a black cat asleep on one of the paintings',
        caption: 'This village’s economy primarily thrived off of fan sales in the past, so we took a fan-painting class with a friendly face',
        layout: { width: 86, offsetX: 10, rotate: -2.4, aspect: 0.75 },
      },
      {
        src: '/images/travel/china/china-05.jpg',
        label: 'SUMMER PALACE',
        title: { top: 'Tower of', bottom: 'Buddhist Incense' },
        alt: 'The Tower of Buddhist Incense at the Summer Palace rising above a tiled roof, framed by overhanging willow branches',
        caption: 'DRAFT — the summer palace, through the trees.',
        layout: { width: 88, offsetX: 6, rotate: -1.8, aspect: 0.67 },
      },
      {
        src: '/images/travel/china/china-03.jpg',
        label: 'HOTPOT',
        title: { top: 'Beijing', bottom: 'Hot Pot' },
        alt: 'Two people leaning into frame at a hotpot dinner, a copper pot and small dishes covering the table',
        caption: 'Of course, we had to eat some famous Beijing hotpot',
        // Portrait photo: near its native 0.75 rather than the slot's 1.5 crop.
        layout: { width: 92, offsetX: 8, rotate: 2.2, aspect: 0.75 },
      },
    ],
  },
  {
    slug: 'london',
    intro:
      'Home base! Studied in London for four months and was so lucky to call it home for a little.',
    photos: [
      {
        src: '/images/travel/london/london-01.jpg',
        label: 'WESTMINSTER',
        title: { top: 'Obligatory', bottom: 'Tower' },
        alt: 'The Elizabeth Tower and Houses of Parliament in late afternoon sun against a blue sky',
        caption: 'the obligatory one.',
        layout: { width: 100, rotate: -1.4, aspect: 0.75 },
      },
      {
        src: '/images/travel/london/london-05.jpg',
        label: 'CAMDEN',
        title: { top: 'Under', bottom: 'Umbrellas' },
        alt: 'A covered lane in Camden Market under a canopy of red and yellow umbrellas, lined with vintage clothing stalls',
        caption: 'camden, under the umbrellas.',
        layout: { width: 100, rotate: 1.1, aspect: 1.5 },
      },
      {
        src: '/images/travel/london/london-07.jpg',
        label: 'OLYMPIC PARK',
        title: { top: 'Half', bottom: 'Marathon' },
        alt: 'A runner holding up a finisher medal outside the London Stadium at Queen Elizabeth Olympic Park, crowds behind',
        caption: 'ran the half. would do it again.',
        layout: { width: 88, offsetX: 8, rotate: -2.2, aspect: 0.75 },
      },
      {
        src: '/images/travel/london/london-04.jpg',
        label: 'TOWER BRIDGE',
        title: { top: 'Caught it', bottom: 'Mid-Lift' },
        alt: 'Tower Bridge seen from directly below with its bascules raised, framing the gothic stonework of the north tower',
        caption: 'caught it mid-lift.',
        layout: { width: 92, rotate: 2, aspect: 0.75 },
      },
      {
        src: '/images/travel/london/london-06.jpg',
        label: 'PHOTOBOOTH',
        title: { top: 'Four', bottom: 'Poses' },
        alt: 'Two hands holding up black-and-white photobooth strips printed with Camden Market along the bottom',
        caption: 'four poses, no retakes.',
        layout: { width: 86, offsetX: 10, rotate: -1.8, aspect: 0.75 },
      },
      {
        src: '/images/travel/london/london-03.jpg',
        label: 'THE STRAND',
        title: { top: 'Not All', bottom: 'Red' },
        alt: 'A black London telephone box on a busy pavement, two people walking past a shopfront behind it',
        caption: 'nobody tells you some of them are black.',
        layout: { width: 96, rotate: 1.6, aspect: 0.67 },
      },
      {
        src: '/images/travel/london/london-02.jpg',
        label: 'TRAFALGAR',
        title: { top: 'Medals', bottom: 'Bitten' },
        alt: 'Two runners in charity vests biting their finisher medals in Trafalgar Square, Nelson’s Column and the National Gallery behind them',
        caption: 'medals taste like tin. worth it.',
        layout: { width: 90, offsetX: 5, rotate: -2.5, aspect: 0.75 },
      },
    ],
  },
  {
    slug: 'madrid',
    intro:
      'Ate our way through Madrid',
    photos: [
      {
        src: '/images/travel/madrid/madrid-02.jpg',
        label: 'EL RETIRO',
        title: { top: 'Alfonso', bottom: 'XII' },
        alt: 'The Monument to Alfonso XII in the Retiro, its colonnade and equestrian statue against a bright blue sky',
        caption: 'the one bit of walking we did.',
        layout: { width: 100, rotate: -1.3, aspect: 0.75 },
      },
      {
        src: '/images/travel/madrid/madrid-01.jpg',
        label: 'BRUNCH',
        title: { top: 'Ordered', bottom: 'for Six' },
        alt: 'An overhead table of brunch plates — pancakes with fruit, avocado toast, granola bowls and three coffees',
        caption: 'ordered for six. there were three of us.',
        layout: { width: 94, rotate: 1.8, aspect: 0.75 },
      },
      {
        src: '/images/travel/madrid/madrid-06.jpg',
        label: 'PAELLA',
        title: { top: 'Guarded', bottom: 'Closely' },
        alt: 'Two people leaning over a pan of seafood paella at an outdoor table, plates and glasses around it',
        caption: 'paella, guarded closely.',
        layout: { width: 88, offsetX: 8, rotate: -2.1, aspect: 0.75 },
      },
      {
        src: '/images/travel/madrid/madrid-03.jpg',
        label: 'LUNCH II',
        title: { top: 'Round', bottom: 'Two' },
        alt: 'An overhead spread of plates on a stone table — sliced steak, chicken, salads and open sandwiches',
        caption: 'round two.',
        layout: { width: 92, rotate: 1.4, aspect: 0.75 },
      },
      {
        src: '/images/travel/madrid/madrid-04.jpg',
        label: 'MIRROR',
        title: { top: 'Every', bottom: 'Shop' },
        alt: 'A mirror selfie of two people in black jackets inside a brightly lit shop',
        caption: 'every shop has a mirror. we used all of them.',
        layout: { width: 86, offsetX: 10, rotate: -1.7, aspect: 0.75 },
      },
      {
        src: '/images/travel/madrid/madrid-05.jpg',
        label: '3PM',
        title: { top: 'The', bottom: 'Wall' },
        alt: 'Two people slumped face-down on a restaurant table in a crowded dining room',
        caption: 'the 3pm wall.',
        layout: { width: 90, offsetX: 4, rotate: 2.4, aspect: 0.75 },
      },
    ],
  },
  {
    slug: 'amsterdam',
    intro:
      'Took the Eurostar from London to Amsterdam and enjoyed the river canals and stroopwaffles.',
    photos: [
      {
        src: '/images/travel/amsterdam/amsterdam-04.jpg',
        label: 'CANAL',
        title: { top: 'Golden', bottom: 'Four Minutes' },
        alt: 'A canal-side street at golden hour, bare trees and parked bicycles lining the water',
        caption: 'golden hour lasted about four minutes.',
        layout: { width: 96, rotate: 1.2, aspect: 0.75 },
      },
      {
        src: '/images/travel/amsterdam/amsterdam-03.jpg',
        label: 'RAIN',
        title: { top: 'One', bottom: 'Umbrella' },
        alt: 'Two people walking away down a wet narrow street under a shared umbrella, a red bicycle leaning against the railing',
        caption: 'one umbrella between us.',
        layout: { width: 88, offsetX: 8, rotate: -2.2, aspect: 0.75 },
      },
      {
        src: '/images/travel/amsterdam/amsterdam-06.jpg',
        label: 'NIJNTJE',
        title: { top: 'Miffy', bottom: 'Census' },
        alt: 'Shelves of Miffy plush rabbits in pastel colours filling a shop display',
        caption: 'i did not buy just one.',
        layout: { width: 92, rotate: 2, aspect: 0.75 },
      },
      {
        src: '/images/travel/amsterdam/amsterdam-05.jpg',
        label: 'BROWN CAFÉ',
        title: { top: 'Steep', bottom: 'Stairs' },
        alt: 'The inside of a bar looking down a staircase, walls covered in gig posters and flyers',
        caption: 'brown bar, low ceiling, good night.',
        layout: { width: 86, offsetX: 10, rotate: -1.6, aspect: 0.75 },
      },
      {
        src: '/images/travel/amsterdam/amsterdam-02.jpg',
        label: 'YVONNE',
        title: { top: 'Sun', bottom: 'Even in Rain' },
        alt: 'A hand holding open a notebook with a handwritten note across two pages, signed off with a heart',
        caption: 'someone wrote in my notebook while i wasn’t looking.',
        layout: { width: 90, offsetX: 4, rotate: 2.3, aspect: 0.75 },
      },
    ],
  },
  {
    slug: 'paris',
    intro:
      'Purchased a baguette and enjoyed it on the Seine River as we waited for the Eiffel Tower to sparkle.',
    photos: [
      {
        src: '/images/travel/paris/paris-07.jpg',
        label: 'TROCADÉRO',
        title: { top: 'On the', bottom: 'Hour' },
        alt: 'The Eiffel Tower lit gold at night above a dark skyline',
        caption: 'waited for the hour. worth it.',
        layout: { width: 100, rotate: -1.2, aspect: 1.5 },
      },
      {
        src: '/images/travel/paris/paris-01.jpg',
        label: 'THE WINDOW',
        title: { top: 'Blue', bottom: 'Hour' },
        alt: 'Someone silhouetted in an open casement window at blue hour, the Eiffel Tower small on the horizon',
        caption: 'that window did a lot of work.',
        layout: { width: 94, rotate: 1.6, aspect: 0.75 },
      },
      {
        src: '/images/travel/paris/paris-05.jpg',
        label: 'ÉTOILE',
        title: { top: 'Empty', bottom: 'Arc' },
        alt: 'The Arc de Triomphe floodlit at night, empty road and bollards in the foreground',
        caption: 'nobody around at that hour.',
        layout: { width: 92, offsetX: 6, rotate: -2, aspect: 0.82 },
      },
      {
        src: '/images/travel/paris/paris-02.jpg',
        label: 'THE SEINE',
        title: { top: 'Peace', bottom: 'Signs' },
        alt: 'Three people posing on the riverside walkway at night with the illuminated Eiffel Tower behind them',
        caption: 'peace signs, obviously.',
        layout: { width: 88, offsetX: 8, rotate: 2.2, aspect: 0.75 },
      },
      {
        src: '/images/travel/paris/paris-04.jpg',
        label: 'LE MARAIS',
        title: { top: 'No', bottom: 'Destination' },
        alt: 'Two people walking along a quiet street past a pale Haussmann building with shuttered windows',
        caption: 'no particular destination.',
        layout: { width: 96, rotate: -1.7, aspect: 0.75 },
      },
      {
        src: '/images/travel/paris/paris-06.jpg',
        label: 'LAST NIGHT',
        title: { top: 'Head', bottom: 'Tipped Back' },
        alt: 'Someone leaning out of frame with their head tipped back, laughing, apartment blocks and an evening sky behind',
        caption: 'the last evening.',
        layout: { width: 86, offsetX: 10, rotate: 1.9, aspect: 0.67 },
      },
      // Near-duplicate of paris-02 from the same moment — delete whichever you
      // like less rather than keeping both.
      {
        src: '/images/travel/paris/paris-03.jpg',
        label: 'THE SEINE II',
        title: { top: 'Same', bottom: 'Moment' },
        alt: 'The same group by the Seine at night, the Eiffel Tower lit behind them',
        caption: '',
        layout: { width: 90, offsetX: 4, rotate: -2.4, aspect: 0.75 },
      },
    ],
  },
  {
    slug: 'marrakesh',
    intro:
      'Souks, then straight out into the desert for camel-riding and ATVing! So so much culture here and had so many meaningful conversations with the locals.',
    photos: [
      {
        src: '/images/travel/marrakesh/marrakesh-01.jpg',
        label: 'JEMAA EL-FNAA',
        title: { top: 'Stall', bottom: 'No. 63' },
        alt: 'A juice stall stacked with oranges and pineapples under an orange awning, vendors leaning over the counter',
        caption: 'stall no. 63. we went back twice.',
        layout: { width: 100, rotate: -1.4, aspect: 0.75 },
      },
      {
        src: '/images/travel/marrakesh/marrakesh-03.jpg',
        label: 'THE DESERT',
        title: { top: 'Three', bottom: 'Camels' },
        alt: 'Three camels standing together in the desert under a heavy grey sky',
        caption: 'they were not impressed by us.',
        layout: { width: 100, rotate: 1.3, aspect: 0.75 },
      },
      {
        src: '/images/travel/marrakesh/marrakesh-04.jpg',
        label: 'AGAFAY',
        title: { top: 'The Whole', bottom: 'Crew' },
        alt: 'A group selfie of six people in the desert, sand dunes and pale sky behind them',
        caption: 'the whole crew, sandy.',
        layout: { width: 92, offsetX: 6, rotate: -2.2, aspect: 1.33 },
      },
      {
        src: '/images/travel/marrakesh/marrakesh-02.jpg',
        label: 'THE MEDINA',
        title: { top: 'Cat', bottom: 'Claimed It' },
        alt: 'Scooters parked against an ochre wall with a carved door, a cat curled asleep on one of the seats',
        caption: 'the cat had claimed it first.',
        layout: { width: 88, offsetX: 8, rotate: 2, aspect: 0.75 },
      },
      {
        src: '/images/travel/marrakesh/marrakesh-05.jpg',
        label: 'QUAD BIKES',
        title: { top: 'Briefly', bottom: 'Terrifying' },
        alt: 'Two people in helmets sitting on a quad bike in the desert, a camp and other riders behind',
        caption: 'quad bikes, briefly terrifying.',
        layout: { width: 94, rotate: -1.8, aspect: 0.75 },
      },
      {
        src: '/images/travel/marrakesh/marrakesh-06.jpg',
        label: 'THE DUNES',
        title: { top: 'White in', bottom: 'the Sahara' },
        alt: 'Two people in white outfits and helmets jumping with their arms up in the desert',
        caption: 'wearing white in the sahara. bold choice.',
        layout: { width: 90, offsetX: 4, rotate: 2.4, aspect: 0.75 },
      },
    ],
  },
  {
    slug: 'mykonos',
    intro:
      'My Mamma Mia dreams became a reality... insane design, views, cats, greek froyo, and gyros.',
    photos: [
      {
        src: '/images/travel/mykonos/mykonos-05.jpg',
        label: 'LITTLE VENICE',
        title: { top: 'On the', bottom: 'Water' },
        alt: 'The Little Venice waterfront at dusk, white houses with coloured balconies right at the water’s edge',
        caption: 'little venice, right on the water.',
        layout: { width: 100, rotate: -1.3, aspect: 1.33 },
      },
      {
        src: '/images/travel/mykonos/mykonos-01.jpg',
        label: 'CHORA',
        title: { top: 'Made', bottom: 'Friends' },
        alt: 'Someone reaching up to a black-and-white cat sitting on a whitewashed wall beside blue railings',
        caption: 'made friends immediately.',
        layout: { width: 92, rotate: 1.9, aspect: 0.75 },
      },
      {
        src: '/images/travel/mykonos/mykonos-06.jpg',
        label: 'THE SEA',
        title: { top: 'Same', bottom: 'Sunset' },
        alt: 'The sun setting into the sea, its light running in a line across the water',
        caption: 'same sunset, every night, still stood up for it.',
        layout: { width: 100, rotate: -1.7, aspect: 0.75 },
      },
      {
        src: '/images/travel/mykonos/mykonos-02.jpg',
        label: 'DINNER',
        title: { top: 'The Bread', bottom: 'Was It' },
        alt: 'A dinner table of prawn pasta, Greek salad, dips and a scored loaf of bread with olive oil',
        caption: 'the bread was the main event.',
        layout: { width: 88, offsetX: 8, rotate: 2.1, aspect: 0.67 },
      },
      {
        src: '/images/travel/mykonos/mykonos-04.jpg',
        label: 'THE BEACH',
        title: { top: 'Last', bottom: 'Ones Off' },
        alt: 'Empty beach loungers with closed umbrellas at dusk, the sea flat behind them',
        caption: 'last ones off the beach.',
        layout: { width: 94, rotate: -2, aspect: 0.75 },
      },
      {
        src: '/images/travel/mykonos/mykonos-03.jpg',
        label: 'MIDNIGHT',
        title: { top: 'Gyros', bottom: 'Again' },
        alt: 'Two people eating gyros at an outdoor table by a lit snack bar at night',
        caption: 'gyros at midnight.',
        layout: { width: 90, offsetX: 5, rotate: 2.3, aspect: 0.75 },
      },
    ],
  },
  {
    slug: 'athens',
    intro:
      'Took the ferry over to Athens to sightsee the historic Acropolis. After a bit of hiking, you can see the whole city view from the top. Fun fact, the city of Athens is considered the birthplace of democracy!',
    photos: [
      {
        src: '/images/travel/athens/athens-04.jpg',
        label: 'THE ACROPOLIS',
        title: { top: 'Looks', bottom: 'Fake' },
        alt: 'The Acropolis on its rock at golden hour, the Parthenon catching the last light above the trees',
        caption: 'it looks fake in person.',
        layout: { width: 100, rotate: -1.4, aspect: 0.75 },
      },
      {
        src: '/images/travel/athens/athens-01.jpg',
        label: 'PHILOPAPPOU',
        title: { top: 'Climbed', bottom: 'For This' },
        alt: 'Two people standing on rocks with their arms raised, the sun setting over the hills behind them',
        caption: 'climbed up for this exact photo.',
        layout: { width: 92, rotate: 1.7, aspect: 0.75 },
      },
      {
        src: '/images/travel/athens/athens-05.jpg',
        label: 'THE AGORA',
        title: { top: 'Low and', bottom: 'White' },
        alt: 'A view over the rooftops of Athens with the long colonnaded Stoa of Attalos in the Agora below',
        caption: 'the whole city, low and white.',
        layout: { width: 100, rotate: -1.9, aspect: 0.75 },
      },
      {
        src: '/images/travel/athens/athens-03.jpg',
        label: 'THE PATH',
        title: { top: 'He Was', bottom: 'Very Good' },
        alt: 'A busker sitting on a low stone wall playing guitar under trees, open guitar case beside them',
        caption: 'he was very good.',
        layout: { width: 88, offsetX: 8, rotate: 2.2, aspect: 0.75 },
      },
      {
        src: '/images/travel/athens/athens-02.jpg',
        label: 'THE FERRY',
        title: { top: 'The Boat', bottom: 'Over' },
        alt: 'Two people sitting by an open ferry door, a whitewashed island town and the sea framed in the doorway',
        caption: 'the boat over.',
        layout: { width: 90, offsetX: 4, rotate: -2.3, aspect: 0.75 },
      },
    ],
  },
  {
    slug: 'hongkong',
    intro:
      'Learned so much about my ancestral history during this trip. My grandpa took us around his hometown village and we visited the elementary school my dad attended. One of my favorite trips.',
    photos: [
      {
        src: '/images/travel/hongkong/hongkong-04.jpg',
        label: 'NGONG PING',
        title: { top: 'Big', bottom: 'Buddha' },
        alt: 'A group selfie of four people in front of the Tian Tan Big Buddha, one of them reaching up to pretend to touch its head',
        caption: 'the big buddha, and a very long staircase.',
        layout: { width: 100, rotate: -1.5, aspect: 0.75 },
      },
      {
        src: '/images/travel/hongkong/hongkong-06.jpg',
        label: 'TAI O',
        title: { top: 'Built on', bottom: 'Water' },
        alt: 'A narrow lane running beside a channel of moored boats, stilt houses either side and green hills behind',
        caption: 'tai o, built over the water.',
        layout: { width: 100, rotate: 1.2, aspect: 0.75 },
      },
      {
        src: '/images/travel/hongkong/hongkong-02.jpg',
        label: 'CAT STREET',
        title: { top: 'All Day', bottom: 'Here' },
        alt: 'An antiques stall on a sloping street, trays of curios laid out under a shopfront hung with red tassels',
        caption: 'could have spent all day on this street.',
        layout: { width: 88, offsetX: 8, rotate: -2.2, aspect: 0.62 },
      },
      {
        src: '/images/travel/hongkong/hongkong-01.jpg',
        label: 'THE SHOPHOUSE',
        title: { top: 'Nothing', bottom: 'Straight' },
        alt: 'The inside of a heritage shophouse with carved dark-wood cabinets, ceramics and red lanterns beside a wooden staircase',
        caption: 'everything carved, nothing straight.',
        layout: { width: 92, rotate: 2, aspect: 1.33 },
      },
      {
        src: '/images/travel/hongkong/hongkong-03.jpg',
        label: 'THE GAP',
        title: { top: 'Streets', bottom: 'Between' },
        alt: 'A narrow alley between tall apartment blocks, bamboo scaffolding and shuttered shopfronts either side',
        caption: 'the gaps between buildings are their own streets.',
        layout: { width: 86, offsetX: 10, rotate: -1.7, aspect: 0.62 },
      },
      {
        src: '/images/travel/hongkong/hongkong-05.jpg',
        label: 'THE CHANNEL',
        title: { top: 'Grey on', bottom: 'Grey' },
        alt: 'A small fishing boat on grey water with misty headlands behind it',
        caption: 'grey water, grey sky, nice anyway.',
        layout: { width: 94, offsetX: 4, rotate: 2.3, aspect: 0.75 },
      },
    ],
  },
  {
    slug: 'kualalumpur',
    intro:
      'So many food courts/hawker centers with an abundance of delicious foods tossed and cooked right in front of you. We also visited many caves and saw so many monkeys everywhere.',
    photos: [
      {
        src: '/images/travel/kualalumpur/kualalumpur-01.jpg',
        label: 'BATU CAVES',
        title: { top: '272', bottom: 'Steps' },
        alt: 'The mouth of Batu Caves from inside, a temple and stairway lit below the huge limestone opening',
        caption: '272 steps. counted them.',
        layout: { width: 100, rotate: -1.4, aspect: 0.67 },
      },
      {
        src: '/images/travel/kualalumpur/kualalumpur-04.jpg',
        label: 'KLCC',
        title: { top: 'From a', bottom: 'Good Chair' },
        alt: 'A hotel lounge with ceiling fans, looking out through a window at the Petronas Towers at dusk',
        caption: 'the towers, from a very comfortable chair.',
        layout: { width: 100, rotate: 1.5, aspect: 0.75 },
      },
      {
        src: '/images/travel/kualalumpur/kualalumpur-02.jpg',
        label: 'BREAKFAST',
        title: { top: 'Roti', bottom: 'Twice' },
        alt: 'An overhead table of roti and curries with bowls of sauce and two iced drinks with pink straws',
        caption: 'breakfast, twice.',
        layout: { width: 92, offsetX: 6, rotate: -2.1, aspect: 0.75 },
      },
      {
        src: '/images/travel/kualalumpur/kualalumpur-03.jpg',
        label: 'THE STAIRS',
        title: { top: 'He Was', bottom: 'In Charge' },
        alt: 'A macaque sitting on a painted urn with its tail curled up, people watching from a few feet away',
        caption: 'he was in charge, not us.',
        layout: { width: 88, offsetX: 8, rotate: 2.2, aspect: 0.75 },
      },
    ],
  },
  {
    slug: 'penang',
    intro:
      'A coconut a day keeps the doctor away. It was so hot and humid, but we tried our best to explore all of historic Georgetown.',
    photos: [
      {
        src: '/images/travel/penang/penang-06.jpg',
        label: 'GEORGE TOWN',
        title: { top: 'Rainbow', bottom: 'Unannounced' },
        alt: 'A Chinese temple roofline against a yellow evening sky with a faint rainbow over the street',
        caption: 'rainbow turned up unannounced.',
        layout: { width: 100, rotate: -1.3, aspect: 0.75 },
      },
      {
        src: '/images/travel/penang/penang-03.jpg',
        label: 'ARMENIAN ST',
        title: { top: 'All of It', bottom: 'Like This' },
        alt: 'A bicycle propped outside a heritage shophouse hung with a Malaysian flag, more bikes and a mural inside',
        caption: 'george town, all of it like this.',
        layout: { width: 92, rotate: 1.8, aspect: 0.62 },
      },
      {
        src: '/images/travel/penang/penang-05.jpg',
        label: 'THE COCONUT',
        title: { top: 'Also on', bottom: 'the Film Page' },
        alt: 'Two coconuts with straws on a round wooden table against a marble wall with a plant',
        caption: 'this is the one on the film page too.',
        layout: { width: 88, offsetX: 8, rotate: -2.2, aspect: 0.75 },
      },
      {
        src: '/images/travel/penang/penang-04.jpg',
        label: 'BATU FERRINGHI',
        title: { top: 'Mid-', bottom: 'Afternoon' },
        alt: 'A beach with fishing boats moored offshore and a parasail in the distance under piled clouds',
        caption: 'batu ferringhi, mid-afternoon.',
        layout: { width: 100, rotate: 1.4, aspect: 1.33 },
      },
      {
        src: '/images/travel/penang/penang-01.jpg',
        label: 'THE MURAL',
        title: { top: 'Obligatory', bottom: 'Again' },
        alt: 'An “I love Penang” mural painted on the end wall of a white building against a blue sky',
        caption: 'obligatory.',
        layout: { width: 90, offsetX: 6, rotate: -1.9, aspect: 0.62 },
      },
      {
        src: '/images/travel/penang/penang-02.jpg',
        label: 'LEBUH CHULIA',
        title: { top: 'Nothing', bottom: 'Open Yet' },
        alt: 'Palm trees and a colonial-era shophouse with green shutters across an empty road',
        caption: 'nothing open yet.',
        layout: { width: 94, offsetX: 3, rotate: 2.1, aspect: 0.62 },
      },
    ],
  },
  {
    slug: 'singapore',
    intro:
      'Last stop. We then moved down to the most southern part of the Asia leg! Much of Singapore is artificially expanded, so it was super interesting exploring the city.',
    photos: [
      {
        src: '/images/travel/singapore/singapore-01.jpg',
        label: 'GARDENS',
        title: { top: 'Count the', bottom: 'Ships' },
        alt: 'A high view over Gardens by the Bay, the Supertrees below and the sea beyond crowded with cargo ships',
        caption: 'count the ships.',
        layout: { width: 100, rotate: -1.4, aspect: 0.75 },
      },
      {
        src: '/images/travel/singapore/singapore-03.jpg',
        label: 'MARINA BAY',
        title: { top: 'Everyone', bottom: 'Takes It' },
        alt: 'The Merlion spouting water at blue hour with Marina Bay Sands lit up across the water and a crowd watching',
        caption: 'everyone takes this photo. so did i.',
        layout: { width: 96, rotate: 1.6, aspect: 0.75 },
      },
      {
        src: '/images/travel/singapore/singapore-05.jpg',
        label: 'JEWEL',
        title: { top: 'An', bottom: 'Airport' },
        alt: 'The indoor waterfall at Jewel Changi falling through a glass lattice dome into terraced gardens',
        caption: 'an airport. genuinely.',
        layout: { width: 100, rotate: -1.8, aspect: 0.75 },
      },
      {
        src: '/images/travel/singapore/singapore-02.jpg',
        label: 'CHICKEN RICE',
        title: { top: 'Twice', bottom: 'In One Day' },
        alt: 'Two trays of Hainanese chicken rice with soup, chilli sauce and greens on a dark wooden table',
        caption: 'twice in one day.',
        layout: { width: 88, offsetX: 8, rotate: 2.2, aspect: 0.75 },
      },
      {
        src: '/images/travel/singapore/singapore-04.jpg',
        label: 'THE POOL',
        title: { top: 'Swam in', bottom: 'the Rain' },
        alt: 'The view from an infinity pool over the Singapore skyline under heavy grey clouds',
        caption: 'swam in the rain.',
        layout: { width: 92, offsetX: 4, rotate: -2.3, aspect: 0.75 },
      },
    ],
  },
];

/** Look up a gallery by slug. Returns undefined for a trip that has no photos yet. */
export function galleryFor(slug: string): TripGallery | undefined {
  return tripGalleries.find((gallery) => gallery.slug === slug);
}
