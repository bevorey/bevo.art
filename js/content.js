/* ─── BEVO.ART — Single source of truth for all site content ──────────────── */

window.BEVO = {

  site: {
    name:        'BEVO',
    domain:      'bevo.art',
    description: 'BEVO.Art is an artist community tokenizing art. We create and curate music, visuals and writing, powered by Web3.',
    whitepaper:  'docs/BEVO_Whitepaper_v2.8.pdf',
    tokenPage:   'pages/token.html',
    galleryPage: 'pages/gallery.html',
    openStagePage: 'pages/open-stage.html',
    shopPage:    'pages/shop.html',
  },

  social: {
    spotify:  'https://open.spotify.com/artist/4mF9PGVr6woqdnAS30mKvW',
    apple:    'https://music.apple.com/us/artist/bevo-rey/6781925906',
    telegram: 'https://t.me/bevotoken',   // confirm this is the right group
    x:        'https://x.com/bevoverse',
    tiktok:   'https://www.tiktok.com/@bevoverse',
    youtube:  'https://www.youtube.com/@bevoverse',
    discord:  'https://discord.gg/xmPvndmbWQ',
    email:    'dev@bevo.art',   // official contact, shown in the footer
  },

  // ── Hero slideshow ────────────────────────────────────────────────────────
  hero: {
    interval: 7000,   // how long each image stays up, in ms
    slides: [
      // type: 'image', 'video' (an .mp4) or 'youtube'
      // position: which part of the image stays in frame (CSS object-position)
      // dim: 0 = black, 1 = full brightness (default 0.5)
      // type: 'youtube' plays a YouTube video muted in the background; id is the part after youtu.be/
      { type: 'video', src: 'images/bevo-promo.mp4', poster: 'images/bevo-promo-poster.jpg', title: 'BEVO.Art', dim: 0.6 },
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
  // Platform logos (simple-icons, CC0), 24x24 paths. Used by artist links and the Open Stage graphic.
  icons: {
    spotify: 'M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z',
    apple: 'M23.994 6.124a9.23 9.23 0 00-.24-2.19c-.317-1.31-1.062-2.31-2.18-3.043a5.022 5.022 0 00-1.877-.726 10.496 10.496 0 00-1.564-.15c-.04-.003-.083-.01-.124-.013H5.986c-.152.01-.303.017-.455.026-.747.043-1.49.123-2.193.4-1.336.53-2.3 1.452-2.865 2.78-.192.448-.292.925-.363 1.408-.056.392-.088.785-.1 1.18 0 .032-.007.062-.01.093v12.223c.01.14.017.283.027.424.05.815.154 1.624.497 2.373.65 1.42 1.738 2.353 3.234 2.801.42.127.856.187 1.293.228.555.053 1.11.06 1.667.06h11.03a12.5 12.5 0 001.57-.1c.822-.106 1.596-.35 2.295-.81a5.046 5.046 0 001.88-2.207c.186-.42.293-.87.37-1.324.113-.675.138-1.358.137-2.04-.002-3.8 0-7.595-.003-11.393zm-6.423 3.99v5.712c0 .417-.058.827-.244 1.206-.29.59-.76.962-1.388 1.14-.35.1-.706.157-1.07.173-.95.045-1.773-.6-1.943-1.536a1.88 1.88 0 011.038-2.022c.323-.16.67-.25 1.018-.324.378-.082.758-.153 1.134-.24.274-.063.457-.23.51-.516a.904.904 0 00.02-.193c0-1.815 0-3.63-.002-5.443a.725.725 0 00-.026-.185c-.04-.15-.15-.243-.304-.234-.16.01-.318.035-.475.066-.76.15-1.52.303-2.28.456l-2.325.47-1.374.278c-.016.003-.032.01-.048.013-.277.077-.377.203-.39.49-.002.042 0 .086 0 .13-.002 2.602 0 5.204-.003 7.805 0 .42-.047.836-.215 1.227-.278.64-.77 1.04-1.434 1.233-.35.1-.71.16-1.075.172-.96.036-1.755-.6-1.92-1.544-.14-.812.23-1.685 1.154-2.075.357-.15.73-.232 1.108-.31.287-.06.575-.116.86-.177.383-.083.583-.323.6-.714v-.15c0-2.96 0-5.922.002-8.882 0-.123.013-.25.042-.37.07-.285.273-.448.546-.518.255-.066.515-.112.774-.165.733-.15 1.466-.296 2.2-.444l2.27-.46c.67-.134 1.34-.27 2.01-.403.22-.043.442-.088.663-.106.31-.025.523.17.554.482.008.073.012.148.012.223.002 1.91.002 3.822 0 5.732z',
    x: 'M14.234 10.162 22.977 0h-2.072l-7.591 8.824L7.251 0H.258l9.168 13.343L.258 24H2.33l8.016-9.318L16.749 24h6.993zm-2.837 3.299-.929-1.329L3.076 1.56h3.182l5.965 8.532.929 1.329 7.754 11.09h-3.182z',
    tiktok: 'M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z',
    youtube: 'M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z',
    discord: 'M20.317 4.3698a19.7913 19.7913 0 00-4.8851-1.5152.0741.0741 0 00-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 00-.0785-.037 19.7363 19.7363 0 00-4.8852 1.515.0699.0699 0 00-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 00.0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 00.0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 00-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 01-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 01.0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 01.0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 01-.0066.1276 12.2986 12.2986 0 01-1.873.8914.0766.0766 0 00-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 00.0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 00.0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 00-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z',
    telegram: 'M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z',
    email: 'M2 5.5A1.5 1.5 0 0 1 3.5 4h17A1.5 1.5 0 0 1 22 5.5v13a1.5 1.5 0 0 1-1.5 1.5h-17A1.5 1.5 0 0 1 2 18.5v-13Zm2.1.5L12 11.6 19.9 6H4.1ZM20 7.9l-7.4 5.2a1 1 0 0 1-1.2 0L4 7.9V18h16V7.9Z',
    opensea: 'M12 0C5.374 0 0 5.374 0 12s5.374 12 12 12 12-5.374 12-12S18.629 0 12 0ZM5.92 12.403l.051-.081 3.123-4.884a.107.107 0 0 1 .187.014c.52 1.169.972 2.623.76 3.528-.088.372-.335.876-.614 1.342a2.405 2.405 0 0 1-.117.199.106.106 0 0 1-.09.045H6.013a.106.106 0 0 1-.091-.163zm13.914 1.68a.109.109 0 0 1-.065.101c-.243.103-1.07.485-1.414.962-.878 1.222-1.548 2.97-3.048 2.97H9.053a4.019 4.019 0 0 1-4.013-4.028v-.072c0-.058.048-.106.108-.106h3.485c.07 0 .12.063.115.132-.026.226.017.459.125.67.206.42.636.682 1.099.682h1.726v-1.347H9.99a.11.11 0 0 1-.089-.173l.063-.09c.16-.231.391-.586.621-.992.156-.274.308-.566.43-.86.024-.052.043-.107.065-.16.033-.094.067-.182.091-.269a4.57 4.57 0 0 0 .065-.223c.057-.25.081-.514.081-.787 0-.108-.004-.221-.014-.327-.005-.117-.02-.235-.034-.352a3.415 3.415 0 0 0-.048-.312 6.494 6.494 0 0 0-.098-.468l-.014-.06c-.03-.108-.056-.21-.09-.317a11.824 11.824 0 0 0-.328-.972 5.212 5.212 0 0 0-.142-.355c-.072-.178-.146-.339-.213-.49a3.564 3.564 0 0 1-.094-.197 4.658 4.658 0 0 0-.103-.213c-.024-.053-.053-.104-.072-.152l-.211-.388c-.029-.053.019-.118.077-.101l1.32.357h.01l.173.05.192.054.07.019v-.783c0-.379.302-.686.679-.686a.66.66 0 0 1 .477.202.69.69 0 0 1 .2.484V6.65l.141.039c.01.005.022.01.031.017.034.024.084.062.147.11.05.038.103.086.165.137a10.351 10.351 0 0 1 .574.504c.214.199.454.432.684.691.065.074.127.146.192.226.062.079.132.156.19.232.079.104.16.212.235.324.033.053.074.108.105.161.096.142.178.288.257.435.034.067.067.141.096.213.089.197.159.396.202.598a.65.65 0 0 1 .029.132v.01c.014.057.019.12.024.184a2.057 2.057 0 0 1-.106.874c-.031.084-.06.17-.098.254-.075.17-.161.343-.264.502-.034.06-.075.122-.113.182-.043.063-.089.123-.127.18a3.89 3.89 0 0 1-.173.221c-.053.072-.106.144-.166.209-.081.098-.16.19-.245.278-.048.058-.1.118-.156.17-.052.06-.108.113-.156.161-.084.084-.15.147-.208.202l-.137.122a.102.102 0 0 1-.072.03h-1.051v1.346h1.322c.295 0 .576-.104.804-.298.077-.067.415-.36.816-.802a.094.094 0 0 1 .05-.03l3.65-1.057a.108.108 0 0 1 .138.103z',
  },

  featured: [
    {
      id:      'bevo-rey',
      name:    'Bevo Rey',
      avatar:  'images/bevo-coin.png',
      mediums: ['Music', 'Art', 'Writing'],
      bio:     'Musician, poet and digital artist, and the founder of BEVO. Every image and song starts as words.',
      // Shown as icons at the bottom of the profile. icon: a key from icons above
      links: [
        { label: 'Spotify',     icon: 'spotify', url: 'https://open.spotify.com/artist/4mF9PGVr6woqdnAS30mKvW' },
        { label: 'Apple Music', icon: 'apple',   url: 'https://music.apple.com/us/artist/bevo-rey/6781925906' },
        { label: 'X',           icon: 'x',       url: 'https://x.com/bevoverse' },
        { label: 'TikTok',      icon: 'tiktok',  url: 'https://www.tiktok.com/@bevoverse' },
        { label: 'YouTube',     icon: 'youtube', url: 'https://www.youtube.com/@bevoverse' },
        { label: 'Discord',     icon: 'discord', url: 'https://discord.gg/xmPvndmbWQ' },
      ],
      // Gallery ids (see gallery below). The slide shows these; the Artists page shows all their gallery items.
      works: ['35', 'silence-is-not-free', 'stone-and-light'],
    },

    // ── Sample artists: placeholders to show the layout. Not real people. ──
    {
      id:      'sample-music',
      sample:  true,
      name:    'Kairo Wynter',
      avatar:  'images/sample-kairo-low-tide.jpg',
      mediums: ['Music', 'Visuals', 'Writing'],
      bio:     'Producer and singer working between dancehall rhythms and ambient sound.',
      // Sample links: icons show but go nowhere until real ones are added
      links:   [
        { label: 'Spotify', icon: 'spotify', url: '' },
        { label: 'Apple Music', icon: 'apple', url: '' },
        { label: 'YouTube', icon: 'youtube', url: '' },
        { label: 'TikTok', icon: 'tiktok', url: '' },
        { label: 'X', icon: 'x', url: '' },
      ],
      works: ['sample-low-tide', 'sample-night-current', 'sample-low-tide-lyric'],
    },
    {
      id:      'sample-art',
      sample:  true,
      name:    'Selah Moss',
      avatar:  'images/sample-selah-blooms.jpg',
      mediums: ['Visuals', 'Writing'],
      bio:     'Watercolour and ink, broken into planes and rebuilt.',
      links:   [
        { label: 'X', icon: 'x', url: '' },
        { label: 'TikTok', icon: 'tiktok', url: '' },
        { label: 'YouTube', icon: 'youtube', url: '' },
        { label: 'OpenSea', icon: 'opensea', url: '' },
      ],
      works: ['sample-blue-hour-bloom', 'sample-broken-planes', 'sample-what-the-water-keeps'],
    },
    {
      id:      'sample-writing',
      sample:  true,
      name:    'Theo Vance',
      avatar:  'images/sample-theo-harbour.jpg',
      mediums: ['Writing', 'Visuals'],
      bio:     'Short fiction and prose poems about islands, faith and leaving home.',
      links:   [
        { label: 'X', icon: 'x', url: '' },
        { label: 'YouTube', icon: 'youtube', url: '' },
        { label: 'Discord', icon: 'discord', url: '' },
      ],
      works: ['sample-salt-letters', 'sample-harbour-at-dusk', 'sample-harbour-hymn'],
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
    // Open Stage page: where BEVO Artists are featured (logo paths: simple-icons, CC0)
    reach: {
      label: 'Where BEVO Artists are featured',
      intro: [
        'Your art, in front of the world. BEVO features its artists on TikTok, X and YouTube, and lists their minted works on OpenSea, where collectors can find them.',
        'BEVO was never meant to stop with me. In 2021, artists from all over sent us their work, and that door opens again.',
      ],
      platforms: [
        { name: 'TikTok',  role: 'Shorts',      url: 'https://www.tiktok.com/@bevoverse', icon: 'tiktok' },
        { name: 'X',       role: 'Posts',       url: 'https://x.com/bevoverse', icon: 'x' },
        { name: 'YouTube', role: 'Videos',      url: 'https://www.youtube.com/@bevoverse', icon: 'youtube' },
        { name: 'OpenSea', role: 'Minted works', url: '', icon: 'opensea' },
      ],
    },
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
  // Gallery menus. Each item's category (and, for music, genre) picks where it shows.
  // label: the menu entry; one: what a single item is called on its tile.
  galleryMenu: {
    music: [
      { key: 'single',       label: 'Singles',               one: 'Single' },
      { key: 'ep',           label: 'EPs',                   one: 'EP' },
      { key: 'album',        label: 'Albums',                one: 'Album' },
      { key: 'remix',        label: 'Remixes',               one: 'Remix' },
      { key: 'instrumental', label: 'Instrumentals & beats', one: 'Instrumental' },
      { key: 'live',         label: 'Live & sessions',       one: 'Live' },
    ],
    genres: ['Dancehall', 'Reggae', 'Soca', 'Afrobeats', 'Hip-hop', 'R&B', 'Gospel', 'Electronic', 'Ambient', 'Jazz', 'Classical'],
    visuals: [
      { key: 'painting',     label: 'Paintings',             one: 'Painting' },
      { key: 'illustration', label: 'Illustration',          one: 'Illustration' },
      { key: 'digital',      label: 'Digital art',           one: 'Digital art' },
      { key: 'photography',  label: 'Photography',           one: 'Photograph' },
      { key: 'collage',      label: 'Collage & mixed media', one: 'Collage' },
      { key: 'gif',          label: 'GIFs & animation',      one: 'Animation' },
      { key: 'short',        label: 'Shorts',                one: 'Short' },
      { key: 'music-video',  label: 'Music videos',          one: 'Music video' },
      { key: 'film',         label: 'Film',                  one: 'Film' },
    ],
    writing: [
      { key: 'poem',         label: 'Poems',                 one: 'Poem' },   // add form: 'Sonnet' (etc.) to an item to tag the kind of poem
      { key: 'lyrics',       label: 'Lyrics',                one: 'Lyrics' },
      { key: 'story',        label: 'Short stories',         one: 'Short story' },
      { key: 'essay',        label: 'Essays',                one: 'Essay' },
      { key: 'book',         label: 'Books',                 one: 'Book' },   // chapters live inside the book
      { key: 'spoken-word',  label: 'Spoken word',           one: 'Spoken word' },
    ],
  },

  gallery: [
    {
      id: 'silence-is-not-free', type: 'art', artist: 'Bevo Rey',
      category: 'digital',
      title: 'Silence Is Not Free',
      src:   'images/freeart.png',
      line:  'They covered the mouth and called it safety. The art remained.',
    },
    {
      id: '35', type: 'music', artist: 'Bevo Rey',
      category: 'single',
      title:      '35',
      meta:       'Single, 2026',
      tracks:     ['Invisible', 'Guard Your Heart', 'Turquoise Dream'],
      appleEmbed: 'https://embed.music.apple.com/us/album/35-single/6782352168?theme=dark',
      appleUrl:   'https://music.apple.com/us/album/35-single/6782352168',
      spotifyUrl: 'https://open.spotify.com/artist/4mF9PGVr6woqdnAS30mKvW',
      // Played right on the BEVO Artists slide (the gallery viewer uses the Apple player)
      spotifyEmbed: 'https://open.spotify.com/embed/artist/4mF9PGVr6woqdnAS30mKvW?utm_source=generator&theme=0',
    },
    {
      id: 'bevo-art-community-is-coming', type: 'video', artist: 'Bevo Rey',
      category: 'film',
      title:   'BEVO Art Community is coming',
      meta:    'Premiered Oct 16, 2026',
      line:    'What is your art?',
      youtube: 'l4XdD2qBNtY',      // the part after watch?v= ; the thumbnail comes from YouTube
    },
    {
      id: 'sample-low-tide', type: 'music', artist: 'Kairo Wynter', sample: true,
      category: 'single', genre: 'Dancehall',
      title: 'Low Tide',
      meta:  'Single, 2026',
      cover: 'images/sample-kairo-low-tide.jpg',
    },
    {
      id: 'fractured', type: 'art', artist: 'Bevo Rey',
      category: 'painting',
      title: 'Fractured',
      src:   'images/art-watercolor.jpg',
      line:  'The face behind the frame knows which mirror lies.',
    },
    {
      id: 'sample-salt-letters', type: 'writing', artist: 'Theo Vance', sample: true,
      category: 'story',
      title: 'Salt Letters',
      text: ['My mother wrote to the sea every Sunday.', 'It never wrote back,', 'but it kept the letters.'],
    },
    {
      id: 'sample-blue-hour-bloom', type: 'art', artist: 'Selah Moss', sample: true,
      category: 'painting',
      title: 'Blue Hour Bloom',
      src:   'images/sample-selah-blooms.jpg',
      line:  'Watercolour and ink on paper.',
    },

    // ── Gallery page only from here ──
    {
      id: 'stone-and-light', type: 'writing', artist: 'Bevo Rey',
      category: 'poem',
      title: 'Stone and Light',
      text: ['Rise above the noise,', 'arms wide as the horizon.', 'Stone holds the light', 'long after the sun has gone.'],
    },
    {
      id: 'ascension', type: 'art', artist: 'Bevo Rey',
      category: 'digital',
      title: 'Ascension',
      src:   'images/art-figure.png',
      line:  'Arms wide as the horizon. Stone holds the light.',
    },
    {
      id: 'sample-broken-planes', type: 'art', artist: 'Selah Moss', sample: true,
      category: 'collage',
      title: 'Broken Planes',
      src:   'images/sample-selah-planes.jpg',
      line:  'Digital collage.',
    },
    {
      id: 'caribbean-frequency', type: 'writing', artist: 'Bevo Rey',
      category: 'poem',
      title: 'Caribbean Frequency',
      text: ['The island does not hurry.', 'It arrives exactly when it means to,', '', 'salt and certainty.'],
    },
    {
      id: 'classical-frequency', type: 'art', artist: 'Bevo Rey',
      category: 'digital',
      title: 'Classical Frequency',
      src:   'images/art-david.jpg',
      line:  'Even marble chews gum.',
    },
    {
      id: 'sample-low-tide-lyric', type: 'writing', artist: 'Kairo Wynter', sample: true,
      category: 'lyrics',
      title: 'Low Tide (lyric)',
      text: ['The water pulls back slow,', 'like it knows I have to go.'],
    },
    {
      id: 'tribal-memory', type: 'art', artist: 'Bevo Rey',
      category: 'illustration',
      title: 'Tribal Memory',
      src:   'images/tribal-pattern.jpg',
      line:  'These lines were drawn before language.',
    },
    {
      id: 'sample-harbour-hymn', type: 'writing', artist: 'Theo Vance', sample: true,
      category: 'poem',
      title: 'Harbour Hymn',
      text: ['We sang to the boats', 'as if they could hear us,', '', 'and some of them came home.'],
    },
    {
      id: 'sample-night-current', type: 'art', artist: 'Kairo Wynter', sample: true,
      category: 'digital',
      title: 'Night Current',
      src:   'images/sample-kairo-night-current.jpg',
      line:  'Cover art for the Low Tide single.',
    },
    {
      id: 'sample-what-the-water-keeps', type: 'writing', artist: 'Selah Moss', sample: true,
      category: 'poem',
      title: 'What the Water Keeps',
      text: ['I paint with more water than colour.', 'What runs off the page', 'is part of the picture too.'],
    },
    {
      id: 'sample-harbour-at-dusk', type: 'art', artist: 'Theo Vance', sample: true,
      category: 'photography',
      title: 'Harbour at Dusk',
      src:   'images/sample-theo-harbour.jpg',
      line:  'Photograph from the Salt Letters series.',
    },
    {
      id: 'sample-the-leaving-season', type: 'writing', artist: 'Theo Vance', sample: true,
      category: 'book',
      title: 'The Leaving Season',
      meta:  'Short novel, 3 chapters so far',
      text:  ['Every family on the island', 'keeps one suitcase packed.'],
      // A book holds its chapters; they open in order inside the viewer
      chapters: [
        { title: 'The Suitcase', text: ['Every family on the island keeps one suitcase packed.', 'Ours lived under my grandmother\u2019s bed, and nobody was allowed to say whose it was.'] },
        { title: 'Ferry Day', text: ['The ferry came on Thursdays.', 'On Thursdays the whole village found a reason to be near the jetty.'] },
        { title: 'Letters Home', text: ['My brother wrote every week the first year.', 'The second year he sent money instead, which my mother said was the same thing, and was not.'] },
      ],
    },
    {
      id: 'the-token-and-the-song', type: 'writing', artist: 'Bevo Rey',
      category: 'poem',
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
    poolLive:        true,   // trading is open: shows the live badge, the Buy button and the Market charts
    // Live charts on the Token page (Market section). Leave a url empty to hide that chart.
    market: {
      dexscreener:   { label: 'DexScreener',   pool: 'PancakeSwap v3',       url: 'https://dexscreener.com/bsc/0x0cabb6d63ad9a62179fcdb6403f4d55149774c75' },
      geckoterminal: { label: 'GeckoTerminal', pool: 'PancakeSwap Infinity', url: 'https://www.geckoterminal.com/bsc/pools/0xfc6c57a129b6ac1fc4d22ba3f89cd761e3175a6487461df63aadbfb1ad7fe2c8' },
    },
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
      { stage: 'Launch',   status: 'complete', milestone: 'Initial offering: 1M BEVO + 1 BNB on PancakeSwap Infinity, locked with UNCX' },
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
