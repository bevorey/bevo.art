/* ─── BEVO.ART — Single source of truth for all site content ──────────────── */

window.BEVO = {

  site: {
    name:        'BEVO',
    domain:      'bevo.art',
    description: 'BEVO.Art is an artist community tokenizing art. We create and curate music, visuals and writing, powered by Web3.',
    whitepaper:  'docs/BEVO_Whitepaper_v2.4.pdf',
    tokenPage:   'pages/token.html',
    galleryPage: 'pages/gallery.html',
    openStagePage: 'pages/open-stage.html',
    shopPage:    'pages/shop.html',
  },

  social: {
    spotify:  'https://open.spotify.com/artist/4mF9PGVr6woqdnAS30mKvW',
    apple:    'https://music.apple.com/us/artist/bevo-rey/6781925906',
    telegram: 'https://t.me/bevotoken',   // confirm this is the right group
    twitter:  'https://twitter.com/bevoart', // confirm this is the right handle
  },

  // ── Hero slideshow ────────────────────────────────────────────────────────
  hero: {
    interval: 7000,   // how long each image stays up, in ms
    slides: [
      // type: 'image' or 'video'
      // position: which part of the image stays in frame (CSS object-position)
      // dim: 0 = black, 1 = full brightness (default 0.5)
      { type: 'image', src: 'images/freeart.png',        title: 'Silence Is Not Free', position: 'center 40%' },
      { type: 'image', src: 'images/art-watercolor.jpg', title: 'Fractured',           position: 'center 35%', dim: 0.45 },
      { type: 'image', src: 'images/tribal-pattern.jpg', title: 'Tribal Memory',       dim: 0.3 },

      // Video: drop an .mp4 into /videos and uncomment.
      // It plays once, then moves on. Add duration: 12000 to cut a long clip short.
      // { type: 'video', src: 'videos/hero-loop.mp4', poster: 'images/freeart.png', title: 'Title' },
    ],
  },

  // ── BEVO Artists (spotlight after the hero) ───────────────────────────
  // One entry per artist, shown in order. Each artist has up to three works,
  // shown side by side: type 'music', 'art' or 'writing'.
  //   music:   spotifyEmbed (optional player) or cover/links for a simple card
  //   art:     src (image), caption
  //   writing: excerpt, link
  // sample: true shows a "Sample" tag. Remove sample artists before launch.
  featured: [
    {
      id:      'bevo-rey',
      name:    'Bevo Rey',
      avatar:  'images/bevo-coin.png',
      mediums: ['Music', 'Art', 'Writing'],
      bio:     'Musician, poet and digital artist, and the founder of BEVO. Every image and song starts as words.',
      links: [
        { label: 'Spotify',     url: 'https://open.spotify.com/artist/4mF9PGVr6woqdnAS30mKvW' },
        { label: 'Apple Music', url: 'https://music.apple.com/us/artist/bevo-rey/6781925906' },
      ],
      works: [
        {
          type:         'music',
          title:        '35',
          meta:         'Single, 2026',
          spotifyEmbed: 'https://open.spotify.com/embed/artist/4mF9PGVr6woqdnAS30mKvW?utm_source=generator&theme=0',
          appleUrl:     'https://music.apple.com/us/album/35-single/6782352168',
        },
        {
          type:    'art',
          title:   'Silence Is Not Free',
          src:     'images/freeart.png',
          caption: 'They covered the mouth and called it safety. The art remained.',
        },
        {
          type:    'writing',
          title:   'Stone and Light',   // PLACEHOLDER: swap in a real poem
          excerpt: 'Rise above the noise / arms wide as the horizon / stone holds the light.',
          link:    '',
        },
      ],
    },

    // ── Sample artists: placeholders to show the layout. Not real people. ──
    {
      id:      'sample-music',
      sample:  true,
      name:    'Kairo Wynter',
      avatar:  'images/sample-kairo-low-tide.jpg',
      mediums: ['Music', 'Video'],
      bio:     'Producer and singer working between dancehall rhythms and ambient sound.',
      links:   [],
      works: [
        { type: 'music', title: 'Low Tide', meta: 'Single, 2026', cover: 'images/sample-kairo-low-tide.jpg', listenUrl: '' },
        { type: 'writing', title: 'Low Tide (lyric)', excerpt: 'The water pulls back slow / like it knows I have to go.', link: '' },
      ],
    },
    {
      id:      'sample-art',
      sample:  true,
      name:    'Selah Moss',
      avatar:  'images/sample-selah-blooms.jpg',
      mediums: ['Art'],
      bio:     'Watercolour and ink, broken into planes and rebuilt.',
      links:   [],
      works: [
        { type: 'art', title: 'Blue Hour Bloom', src: 'images/sample-selah-blooms.jpg', caption: 'Watercolour and ink on paper.' },
        { type: 'art', title: 'Broken Planes',   src: 'images/sample-selah-planes.jpg', caption: 'Digital collage.' },
      ],
    },
    {
      id:      'sample-writing',
      sample:  true,
      name:    'Theo Vance',
      avatar:  'images/sample-theo-harbour.jpg',
      mediums: ['Writing'],
      bio:     'Short fiction and prose poems about islands, faith and leaving home.',
      links:   [],
      works: [
        { type: 'writing', title: 'Salt Letters', excerpt: 'My mother wrote to the sea every Sunday. It never wrote back, but it kept the letters.', link: '' },
        { type: 'writing', title: 'Harbour Hymn', excerpt: 'We sang to the boats as if they could hear us, and some of them came home.', link: '' },
      ],
    },
  ],

  // ── Open Stage ────────────────────────────────────────────────────────────
  openStage: {
    intro: [
      'BEVO was never meant to stop with me. In 2021, artists from all over sent us their work, and that door opens again.',
      'Anyone can submit music, video, digital art and writing they’ve created. Featured works are put on display and promoted on BEVO, minted as NFTs linked to a verified artist NFT, and songs can eventually be added to a BEVO album. BEVO holders help decide who is featured next.',
    ],
    // Shown on the home page (title + text) and the Open Stage page (+ detail)
    steps: [
      { title: 'Submit your work', text: 'Send a song, video, artwork or piece of writing you created.',
        detail: 'Music, visuals (images, paintings, videos and shorts) and writing are all welcome. Submit through the Open Stage form once it opens.' },
      { title: 'Get featured', text: 'Selected work is put on display and promoted on BEVO.',
        detail: 'Featured work goes into the Gallery and in front of the BEVO community.' },
      { title: 'Holders vote', text: '$BEVO holders help decide who is featured next.',
        detail: 'The people who hold $BEVO help choose which artists and works get the spotlight.' },
      { title: 'Minted and verified', text: 'You get a verified BEVO Artist NFT, and each featured work is minted and linked to it.',
        detail: 'Your artist NFT is your verified identity on BEVO. Every featured work is minted as its own NFT, linked to yours, so anyone can confirm it is really your work.' },
      { title: 'Become a BEVO Artist', text: 'Featured artists join the roster and the Featured Artists spotlight. Songs can land on a BEVO album.',
        detail: 'You join the BEVO Artists roster and the Featured Artists spotlight, and songs can be added to a BEVO album.' },
    ],
    // Open Stage page: how artists and works are minted and verified
    nft: {
      label: 'Minted and verified',
      title: 'Every artist and every work, on chain',
      intro: 'When you become a BEVO Artist, your identity and your work are minted as NFTs on BNB Smart Chain. Anyone can check on chain that a work really comes from you.',
      cards: [
        { tag: 'Artist NFT', title: 'Your verified identity',
          text: 'Each BEVO Artist is minted one artist NFT. It is your mark on BEVO: proof that you are a verified BEVO Artist, held in your own wallet.' },
        { tag: 'Work NFTs', title: 'Each featured work, minted',
          text: 'Every featured song, visual or piece of writing is minted as its own NFT and linked to your artist NFT, so its origin can always be traced back to you.' },
      ],
      note: 'Minting opens with the Open Stage in the Growth stage. Full terms for ownership, sales and royalties will be published before minting begins.',
    },
    status: 'Submissions open in the Growth stage of the roadmap. Join the list and you’ll hear first.',
  },

  // ── Gallery: music, art, writing and video in one grid ────────────────────
  // Shown in this order. Visitors filter by Music, Visuals (art and video) or Writing.
  //
  // id:   permanent and unique, lowercase letters, numbers and dashes.
  //       Likes and views are stored against it, so never change an id
  //       once the item is live, or its counts start again from zero.
  // type: 'art' | 'music' | 'writing' | 'video'
  //
  //   art:     src (image), line (the words it grew from)
  //   music:   meta, tracks, appleEmbed (player shown when opened),
  //            spotifyUrl / appleUrl (links), cover (optional image)
  //   writing: text (array of lines; '' makes a stanza break)
  //   video:   youtube: 'VIDEO_ID'  (from youtube.com/watch?v=VIDEO_ID)
  //         or tiktok:  'VIDEO_ID'  (the number at the end of the TikTok link)
  //            poster (image for the tile; YouTube makes its own if left out)
  //            preview (optional short muted .mp4 loop for the tile, under 5 MB)
  //
  // PLACEHOLDERS: the art lines and the three poems are placeholder words.
  // Replace them with your own.
  // The first six show on the home page; the Gallery page shows them all.
  // sample: true marks placeholder work by the sample artists in Featured.
  // Remove those entries (and the sample artists) before launch.
  gallery: [
    {
      id: 'silence-is-not-free', type: 'art', artist: 'Bevo Rey',
      title: 'Silence Is Not Free',
      src:   'images/freeart.png',
      line:  'They covered the mouth and called it safety. The art remained.',
    },
    {
      id: '35', type: 'music', artist: 'Bevo Rey',
      title:      '35',
      meta:       'Single, 2026',
      tracks:     ['Invisible', 'Guard Your Heart', 'Turquoise Dream'],
      appleEmbed: 'https://embed.music.apple.com/us/album/35-single/6782352168?theme=dark',
      appleUrl:   'https://music.apple.com/us/album/35-single/6782352168',
      spotifyUrl: 'https://open.spotify.com/artist/4mF9PGVr6woqdnAS30mKvW',
    },
    {
      id: 'sample-low-tide', type: 'music', artist: 'Kairo Wynter', sample: true,
      title: 'Low Tide',
      meta:  'Single, 2026',
      cover: 'images/sample-kairo-low-tide.jpg',
    },
    {
      id: 'fractured', type: 'art', artist: 'Bevo Rey',
      title: 'Fractured',
      src:   'images/art-watercolor.jpg',
      line:  'The face behind the frame knows which mirror lies.',
    },
    {
      id: 'sample-salt-letters', type: 'writing', artist: 'Theo Vance', sample: true,
      title: 'Salt Letters',
      text: ['My mother wrote to the sea every Sunday.', 'It never wrote back,', 'but it kept the letters.'],
    },
    {
      id: 'sample-blue-hour-bloom', type: 'art', artist: 'Selah Moss', sample: true,
      title: 'Blue Hour Bloom',
      src:   'images/sample-selah-blooms.jpg',
      line:  'Watercolour and ink on paper.',
    },

    // ── Gallery page only from here ──
    {
      id: 'stone-and-light', type: 'writing', artist: 'Bevo Rey',
      title: 'Stone and Light',
      text: ['Rise above the noise,', 'arms wide as the horizon.', 'Stone holds the light', 'long after the sun has gone.'],
    },
    {
      id: 'ascension', type: 'art', artist: 'Bevo Rey',
      title: 'Ascension',
      src:   'images/art-figure.png',
      line:  'Arms wide as the horizon. Stone holds the light.',
    },
    {
      id: 'sample-broken-planes', type: 'art', artist: 'Selah Moss', sample: true,
      title: 'Broken Planes',
      src:   'images/sample-selah-planes.jpg',
      line:  'Digital collage.',
    },
    {
      id: 'caribbean-frequency', type: 'writing', artist: 'Bevo Rey',
      title: 'Caribbean Frequency',
      text: ['The island does not hurry.', 'It arrives exactly when it means to,', '', 'salt and certainty.'],
    },
    {
      id: 'classical-frequency', type: 'art', artist: 'Bevo Rey',
      title: 'Classical Frequency',
      src:   'images/art-david.jpg',
      line:  'Even marble chews gum.',
    },
    {
      id: 'sample-low-tide-lyric', type: 'writing', artist: 'Kairo Wynter', sample: true,
      title: 'Low Tide (lyric)',
      text: ['The water pulls back slow,', 'like it knows I have to go.'],
    },
    {
      id: 'tribal-memory', type: 'art', artist: 'Bevo Rey',
      title: 'Tribal Memory',
      src:   'images/tribal-pattern.jpg',
      line:  'These lines were drawn before language.',
    },
    {
      id: 'sample-harbour-hymn', type: 'writing', artist: 'Theo Vance', sample: true,
      title: 'Harbour Hymn',
      text: ['We sang to the boats', 'as if they could hear us,', '', 'and some of them came home.'],
    },
    {
      id: 'the-token-and-the-song', type: 'writing', artist: 'Bevo Rey',
      title: 'The Token and the Song',
      text: ['They said art had no price.', 'We gave it a contract address.'],
    },

    // Video examples: copy one, fill in the ID, and remove the // marks.
    // { id: 'turquoise-dream-video', type: 'video', artist: 'Bevo Rey', title: 'Turquoise Dream', youtube: 'VIDEO_ID' },
    // { id: 'invisible-short',       type: 'video', artist: 'Bevo Rey', title: 'Invisible', tiktok: 'VIDEO_ID', poster: 'images/freeart.png' },
  ],

  // ── Shop: BEVO Essentials (Shopify) ───────────────────────────────────────
  // Until the Shopify details are filled in, products show with a waitlist.
  //   storeUrl:        your store's address, e.g. 'https://shop.bevo.art'
  //                    (adds a "View in store" link to each product with a handle)
  //   storeDomain +    from Shopify: Settings > Apps > Develop apps > Storefront API.
  //   storefrontToken  With both set, each product with a shopifyId gets a real
  //                    Add to cart button and cart, run by Shopify.
  // PRICES ARE PROPOSALS: set your own before launch.
  shop: {
    name:            'BEVO Essentials',
    tagline:         'Minimal. Functional. Monochrome.',
    storeUrl:        '',
    storeDomain:     '',   // e.g. 'bevo-art.myshopify.com'
    storefrontToken: '',
    currency:        'USD',
    homePicks:       ['track-jacket', 'pullover-hoodie', 'signature-cap'],

    // colours: one entry per colourway; images[0] shows first, images[1] on hover
    // shopifyId: the product's number in Shopify (from its admin page address)
    // handle:    the product's address in the store, e.g. 'essential-tee'
    products: [
      { id: 'essential-tee', name: 'Essential Tee', price: 350, handle: '', shopifyId: '',
        colours: [
          { name: 'Black', swatch: '#111', images: ['images/shop/tee-black.jpg'] },
          { name: 'White', swatch: '#f2f2f2', images: ['images/shop/tee-white.jpg'] },
        ] },
      { id: 'signature-polo', name: 'Signature Polo', price: 395, handle: '', shopifyId: '',
        colours: [
          { name: 'Black', swatch: '#111', images: ['images/shop/polo-black.jpg'] },
          { name: 'White', swatch: '#f2f2f2', images: ['images/shop/polo-white.jpg'] },
        ] },
      { id: 'crewneck', name: 'Crewneck Sweatshirt', price: 450, handle: '', shopifyId: '',
        colours: [
          { name: 'Black', swatch: '#111', images: ['images/shop/crew-black.jpg'] },
          { name: 'White', swatch: '#f2f2f2', images: ['images/shop/crew-white.jpg'] },
        ] },
      { id: 'pullover-hoodie', name: 'Pullover Hoodie', price: 550, handle: '', shopifyId: '',
        colours: [
          { name: 'Black', swatch: '#111', images: ['images/shop/hoodie-black.jpg'] },
          { name: 'White', swatch: '#f2f2f2', images: ['images/shop/hoodie-white.jpg'] },
        ] },
      { id: 'zip-hoodie', name: 'Zip Hoodie', price: 595, handle: '', shopifyId: '',
        colours: [
          { name: 'Black', swatch: '#111', images: ['images/shop/zip-black.jpg'] },
          { name: 'White', swatch: '#f2f2f2', images: ['images/shop/zip-white.jpg'] },
        ] },
      { id: 'track-jacket', name: 'Track Jacket', price: 750, handle: '', shopifyId: '',
        colours: [
          { name: 'Black', swatch: '#111', images: ['images/shop/track-black.jpg'] },
          { name: 'White', swatch: '#f2f2f2', images: ['images/shop/track-white.jpg'] },
        ] },
      { id: 'signature-cap', name: 'Signature Cap', price: 350, handle: '', shopifyId: '',
        colours: [
          { name: 'Black', swatch: '#111', images: ['images/shop/cap-black.jpg', 'images/shop/cap-black-back.jpg'] },
          { name: 'White', swatch: '#f2f2f2', images: ['images/shop/cap-white.jpg', 'images/shop/cap-white-back.jpg'] },
        ] },
    ],

    // Wide tile at the end of the Shop page grid
    collection: { src: 'images/shop/collection.jpg', caption: 'The full Essentials collection' },

    details: [
      { src: 'images/shop/detail-label.jpg',  caption: 'Side label' },
      { src: 'images/shop/detail-sleeve.jpg', caption: 'Sleeve mark' },
      { src: 'images/shop/detail-zip.jpg',    caption: 'Zip pull' },
      { src: 'images/shop/detail-neck.jpg',   caption: 'Neck label' },
    ],
  },

  // ── Token (whitepaper v2.4) ───────────────────────────────────────────────
  // The landing page shows a summary; pages/token.html shows everything.
  // The charts calculate from maxSupply, openingPrice and launchPool.
  token: {
    name:            'BEVO NFT ART TOKEN',
    symbol:          '$BEVO',
    chain:           'Binance Smart Chain',
    standard:        'BEP-20',
    dex:             'PancakeSwap Infinity',
    lock:            'UNCX',
    contractAddress: '0x2dd5765Ffc9c50d398bF2E0647228d6505b989dC',
    poolLive:        false,  // set to true when the PancakeSwap pool is live: the Buy button appears
    holderForm:      '',     // link to the original-holder wallet form, once it is published
    audit:           '',     // link to the audit report, once it is published

    maxSupply:    7770000,
    openingPrice: 0.000001,          // BNB per BEVO
    launchPool:   { bevo: 1000000, bnb: 1 },
    release:      { bevo: 1000000, bnb: 1, count: 3 },

    // color: chart colours, checked for colour-blind separation on the dark background
    allocation: [
      { key: 'liquidity', label: 'Liquidity reserve', bevo: 3000000, color: '#d28e05',
        terms: 'Locked. 1M released each year for three years; BEVO the pool does not need is burned.' },
      { key: 'exchange',  label: 'Exchange reserve',  bevo: 3000000, color: '#338ced',
        terms: 'Locked for nine months, then available for signed exchange agreements.' },
      { key: 'initial',   label: 'Initial offering',  bevo: 1000000, color: '#00a888',
        terms: 'Paired with 1 BNB on PancakeSwap Infinity. All of it can be bought from the first trade.' },
      { key: 'dev',       label: 'Development fund',  bevo: 770000,  color: '#e76624',
        terms: 'Released in stages for early project development, from a multi-signature wallet.' },
    ],

    devFund: [
      { label: 'Product and security',       bevo: 250000, covers: 'Building the project, smart contracts, audits' },
      { label: 'Community and rewards',      bevo: 200000, covers: 'Early contributors, airdrops, holder programmes' },
      { label: 'Marketing and partnerships', bevo: 150000, covers: 'Launch promotion, content, collaborations' },
      { label: 'Legal and operations',       bevo: 100000, covers: 'Legal advice, compliance, running costs' },
      { label: 'Contingency',                bevo: 70000,  covers: 'Unplanned needs' },
    ],

    v1Contract: '0xc6cb12df4520b7bf83f64c79c585b8462e18b6aa',

    locks: [
      { what: 'Initial liquidity: 1M BEVO + 1 BNB', starts: 'As soon as it is supplied', first: '1 year', then: 'Relocked for 1 year' },
      { what: 'Yearly liquidity additions',         starts: 'As soon as each is supplied', first: '1 year', then: 'Relocked for 1 year' },
      { what: 'Liquidity reserve: 3M BEVO',         starts: 'Launch', first: '1 year',   then: '1M is released and the rest is relocked for 1 year' },
      { what: 'Exchange reserve: 3M BEVO',          starts: 'Launch', first: '9 months', then: 'BEVO under a signed agreement is released and the rest is relocked for 1 year' },
    ],

    // status: 'complete' | 'pending' | 'planned'
    roadmap: [
      { stage: 'Launch',   status: 'complete', milestone: 'Contract deployed on BSC mainnet' },
      { stage: 'Launch',   status: 'pending',  milestone: 'Initial offering: 1M BEVO + 1 BNB on PancakeSwap Infinity, locked with UNCX' },
      { stage: 'Launch',   status: 'pending',  milestone: 'Liquidity and exchange reserves locked with UNCX' },
      { stage: 'Launch',   status: 'pending',  milestone: 'Independent smart contract audit published' },
      { stage: 'Launch',   status: 'pending',  milestone: 'NFT collection launches on OpenSea' },
      { stage: 'Launch',   status: 'pending',  milestone: 'Original holder wallet submissions and vetting open' },
      { stage: 'Launch',   status: 'pending',  milestone: 'First-stage original holder distribution' },
      { stage: 'Month 9',  status: 'planned',  milestone: 'Exchange reserve unlocks for exchange agreements' },
      { stage: 'Month 12', status: 'planned',  milestone: 'First liquidity release; unmatched BEVO burned' },
      { stage: 'After a reserve unlocks', status: 'planned', milestone: 'Second-stage original holder distribution' },
      { stage: 'Month 24', status: 'planned',  milestone: 'Second liquidity release; unmatched BEVO burned' },
      { stage: 'Month 36', status: 'planned',  milestone: 'Third liquidity release; unmatched BEVO burned' },
      { stage: 'Growth',   status: 'planned',  milestone: 'Open submissions return' },
      { stage: 'Growth',   status: 'planned',  milestone: 'Holder voting on featured submissions' },
      { stage: 'Growth',   status: 'planned',  milestone: 'BEVO Artists roster and first BEVO album' },
    ],

    risks: [
      { title: 'Small opening pool', text: 'The price can move sharply both ways. If buyers take 500,000 BEVO, the price reaches 4x launch. If all of it is sold back, it returns to launch level, and people who bought near the top lose most of their money.' },
      { title: 'Burns do not guarantee gains', text: 'Burning cuts supply but does not create demand, so the price can still fall.' },
      { title: 'Project discretion', text: 'The project can adjust the timing and size of liquidity releases.' },
      { title: 'Contract risk', text: 'Token, lock and pool contracts can contain faults, even after an audit.' },
      { title: 'Delayed liquidity', text: 'A bulk exchange purchase can leave the PancakeSwap pool without new project liquidity for up to three extra years, so its price may stay more volatile.' },
    ],

    disclaimer: 'Nothing on this site is financial, investment or legal advice. Cryptocurrency carries significant risk, including total loss. BEVO NFT ART TOKEN is a creative project, not a registered security. Do your own research and consult qualified advisors before making any financial decision.',
  },

  // ── A message from Bevo (from the whitepaper, in Bevo's words) ────────────
  message: {
    quote: 'Art does not begin with a canvas. It begins with a thought.',
    paragraphs: [
      'That same paintbrush is now in everyone’s hands. Endless AI artwork is crowding every channel, and in that noise it is hard for real art to be discovered. That is where BEVO comes in — an art platform that curates art based on the people who create and consume it.',
      'The original BEVO Token launched in 2021 with a singular ambition: to become the de facto art token on the Binance Smart Chain. It sold out a 500 BNB presale on DxSale and proved that a community trusted in art as a store of value.',
      'BEVO is the ultimate creative outlet for us. Music, poems, digital art, books and stories — everything is AI powered, and all of it is anchored to a single token on the Binance Smart Chain.',
    ],
    signoff: 'This is my new message.',
  },

};
