export interface ImageTargetConfig {
  slug: string
  targetKB: number
  pageTitle: string
  pageHeading: string
  pageSubtitle: string
  metaTitle: string
  metaDescription: string
  keywords: string[]
  faq: { q: string; a: string }[]
  useCase: string
}

export const IMAGE_TARGETS: Record<string, ImageTargetConfig> = {
  '20kb': {
    slug: 'compress-image-to-20kb',
    targetKB: 20,
    pageTitle: 'Compress Image to 20KB Online',
    pageHeading: 'Compress Image to 20KB Online Free',
    pageSubtitle: 'Reduce JPG, PNG, and WebP images to under 20KB for passport applications, SSC, UPSC, and government portal uploads. 100% private in your browser.',
    metaTitle: 'Compress Image to 20KB Online Free — Passport & Govt Portals | Wyori',
    metaDescription: 'Compress image to 20KB online for free. Exact target size for SSC, UPSC, NEET, passport photos, and signature uploads. No signup, zero uploads.',
    keywords: [
      'compress image to 20kb',
      'reduce image size to 20kb',
      'photo compressor to 20kb online',
      'resize image to 20kb',
      'compress signature to 20kb',
      'passport photo compressor 20kb',
      'ssc exam photo compressor 20kb',
      'upsc photo resize 20kb',
      'compress image under 20kb free',
    ],
    faq: [
      { q: 'How do I compress an image to exactly 20KB?', a: 'Upload your JPG, PNG, or WebP photo to Wyori. Our binary search engine automatically adjusts compression quality and dimensions so the file size is strictly under 20KB without blurring essential details.' },
      { q: 'Is this 20KB compressor accepted by government and exam portals?', a: 'Yes! Most portals (SSC, UPSC, NEET, PAN card, Passport Seva) require photos or signatures between 10KB and 20KB. Wyori guarantees your output stays under 20KB.' },
      { q: 'Are my confidential documents and photos safe?', a: '100% safe. Wyori processes everything client-side directly in your browser using HTML5 Canvas. Your photo is never uploaded to any server or cloud.' },
      { q: 'Can I compress signatures to under 20KB?', a: 'Yes. Black and white signatures compress with extreme sharpness, easily meeting the strict 10KB–20KB requirements.' },
    ],
    useCase: 'Government job applications, UPSC, SSC, NEET, JEE, passport photos, signature uploads.',
  },
  '50kb': {
    slug: 'compress-image-to-50kb',
    targetKB: 50,
    pageTitle: 'Compress Image to 50KB Online',
    pageHeading: 'Compress Image to 50KB Online Free',
    pageSubtitle: 'Reduce JPG, PNG, and WebP images to under 50KB without losing quality. Ideal for job applications, visa submissions, and web portals.',
    metaTitle: 'Compress Image to 50KB Online Free — Exact Target Size | Wyori',
    metaDescription: 'Compress image to 50KB online for free. Exact file size reduction for job portals, visas, and websites. 100% client-side, zero server uploads.',
    keywords: [
      'compress image to 50kb',
      'reduce image size to 50kb',
      'photo compressor 50kb',
      'compress jpg to 50kb online',
      'resize image to 50kb',
      'compress photo to 50kb online free',
      'image reducer 50kb',
      'compress image under 50kb',
      'best 50kb image compressor',
    ],
    faq: [
      { q: 'How does Wyori compress an image to under 50KB?', a: 'Wyori uses an intelligent binary search compression algorithm that tests multiple quality and resolution passes to deliver the highest possible clarity while guaranteeing the file size is below 50KB.' },
      { q: 'Will compressing to 50KB ruin the image quality?', a: 'No. For standard photos and documents, 50KB retains crisp text and clear facial details. We optimize compression matrices to eliminate harsh artifacts.' },
      { q: 'What formats can I compress to 50KB?', a: 'You can upload JPG, PNG, WebP, GIF, or BMP files. You can export in high-quality JPG or modern WebP.' },
      { q: 'Is there a limit on how many images I can compress?', a: 'No limits. Wyori is completely free forever. You can compress as many photos as you want without paying or signing up.' },
    ],
    useCase: 'Visa applications, CV/Resume profile photos, portal uploads, email attachments.',
  },
  '100kb': {
    slug: 'compress-image-to-100kb',
    targetKB: 100,
    pageTitle: 'Compress Image to 100KB Online',
    pageHeading: 'Compress Image to 100KB Online Free',
    pageSubtitle: 'Optimize photos and graphics to under 100KB. Perfect balance between high visual fidelity and fast website load speeds.',
    metaTitle: 'Compress Image to 100KB Online Free — Web & Email Reducer | Wyori',
    metaDescription: 'Compress image to 100KB online for free. Perfect for websites, Shopify stores, and email marketing. Instant in-browser processing, no watermark.',
    keywords: [
      'compress image to 100kb',
      'reduce image size to 100kb',
      'photo compressor 100kb',
      'compress jpg to 100kb',
      'compress png to 100kb online',
      'resize image under 100kb',
      'shopify image compressor 100kb',
    ],
    faq: [
      { q: 'Why is 100KB the recommended size for websites?', a: 'Web performance guidelines recommend keeping web images around or under 100KB to ensure fast Core Web Vitals (LCP) and sub-second page load times on mobile devices.' },
      { q: 'Does Wyori support batch compression to 100KB?', a: 'Yes. You can drag and drop multiple images at once and download each optimized file or batch download them.' },
      { q: 'Is 100KB good for e-commerce products?', a: 'Yes. 100KB provides sharp product photos on Shopify, WooCommerce, and Amazon without slowing down checkout conversions.' },
    ],
    useCase: 'Shopify stores, blogs, newsletter graphics, e-commerce product photos.',
  },
  '200kb': {
    slug: 'compress-image-to-200kb',
    targetKB: 200,
    pageTitle: 'Compress Image to 200KB Online',
    pageHeading: 'Compress Image to 200KB Online Free',
    pageSubtitle: 'Compress large camera photos down to 200KB with crystal clear visual clarity. Fast, private, and free.',
    metaTitle: 'Compress Image to 200KB Online Free — High Quality Compressor | Wyori',
    metaDescription: 'Compress image to 200KB online for free. Keep high resolution while slashing 80-90% of file size. Zero file limits, no sign up required.',
    keywords: [
      'compress image to 200kb',
      'reduce image size to 200kb',
      'photo compressor 200kb',
      'compress jpg to 200kb online',
      'image resizer 200kb',
    ],
    faq: [
      { q: 'How much file size can I save compressing to 200KB?', a: 'Most modern smartphone photos are 4MB–8MB. Compressing to 200KB reduces file size by over 95% while keeping the image looking virtually identical on screens.' },
      { q: 'Can I keep transparent backgrounds for PNGs?', a: 'Yes! If you select WebP or PNG format, transparency is preserved.' },
    ],
    useCase: 'High-res hero banners, portfolio showcases, real estate listings.',
  },
  '500kb': {
    slug: 'compress-image-to-500kb',
    targetKB: 500,
    pageTitle: 'Compress Image to 500KB Online',
    pageHeading: 'Compress Image to 500KB Online Free',
    pageSubtitle: 'Shrink massive 10MB+ DSLR and smartphone photos to under 500KB without any noticeable compression artifacts.',
    metaTitle: 'Compress Image to 500KB Online Free — Fast Image Reducer | Wyori',
    metaDescription: 'Compress image to 500KB online. Reduce 10MB+ photos to under 500KB with pristine quality. 100% private, no signup needed.',
    keywords: [
      'compress image to 500kb',
      'reduce image size to 500kb',
      'photo compressor 500kb',
      'compress photo to 500kb',
      'shrink image to 500kb online',
    ],
    faq: [
      { q: 'Is 500KB suitable for print or large displays?', a: 'Yes. 500KB in modern WebP or optimized JPEG easily supports full-HD (1920x1080) and 2K viewing.' },
      { q: 'Can I compress RAW photos converted to JPG?', a: 'Yes. Any JPG, PNG, or WebP converted from RAW can be dropped in and compressed instantly.' },
    ],
    useCase: 'Photography portfolios, large slide decks, presentations, print previews.',
  },
  '1mb': {
    slug: 'compress-image-to-1mb',
    targetKB: 1024,
    pageTitle: 'Compress Image to 1MB Online',
    pageHeading: 'Compress Image to 1MB Online Free',
    pageSubtitle: 'Reduce ultra high-res 15MB–25MB photos to under 1MB. Retain maximum detail for professional photographers and designers.',
    metaTitle: 'Compress Image to 1MB Online — HD Photo Size Reducer | Wyori',
    metaDescription: 'Compress image to 1MB online for free. Turn heavy 15MB+ camera photos into lightweight 1MB files. Instant browser processing.',
    keywords: [
      'compress image to 1mb',
      'reduce image size to 1mb',
      'photo compressor 1mb',
      'compress photo under 1mb online',
      'compress image to 1 megabyte',
    ],
    faq: [
      { q: 'Why compress images to 1MB?', a: 'Many email clients, Slack workspaces, and cloud forms reject uploads larger than 1MB or 2MB. Compressing to 1MB maintains studio-grade resolution while fitting upload thresholds.' },
    ],
    useCase: 'Email attachments, Slack uploads, design handoffs, client proofing.',
  },
  '2mb': {
    slug: 'compress-image-to-2mb',
    targetKB: 2048,
    pageTitle: 'Compress Image to 2MB Online',
    pageHeading: 'Compress Image to 2MB Online Free',
    pageSubtitle: 'Compress large image files to under 2MB for web uploads, email servers, and portal requirements.',
    metaTitle: 'Compress Image to 2MB Online — Digital Image Reducer | Wyori',
    metaDescription: 'Compress image to 2MB online for free. Fast, client-side, zero uploads. Perfect for files rejected by 2MB limit forms.',
    keywords: [
      'compress image to 2mb',
      'reduce image size to 2mb',
      'photo compressor 2mb',
      'compress photo under 2mb',
    ],
    faq: [
      { q: 'Why do so many portals have a 2MB limit?', a: '2MB has been the standard PHP and web server upload limit for decades. Wyori makes sure your images slip right under that 2MB bar every time.' },
    ],
    useCase: 'Server upload thresholds, application forms, cloud drives.',
  },
  'discord': {
    slug: 'compress-image-for-discord',
    targetKB: 8192, // 8MB free Discord limit
    pageTitle: 'Compress Image for Discord',
    pageHeading: 'Compress Image for Discord (Under 8MB / 25MB)',
    pageSubtitle: 'Compress photos, memes, and artwork to fit Discord file upload limits without Nitro. Fast, free, and private.',
    metaTitle: 'Compress Image for Discord Online — Bypass 8MB Limit Free | Wyori',
    metaDescription: 'Compress image for Discord to fit under the 8MB and 25MB file upload limits. Share memes and high-res art without Discord Nitro.',
    keywords: [
      'compress image for discord',
      'discord image compressor',
      'reduce image size for discord 8mb',
      'discord photo compressor under 8mb',
      'compress picture for discord without nitro',
      'discord 25mb image compressor',
    ],
    faq: [
      { q: 'What is the Discord file size upload limit?', a: 'Standard free Discord accounts have a file upload limit of 10MB (historically 8MB). Discord Nitro allows up to 25MB or 500MB. Wyori compresses your image to fit comfortably under Discord limits.' },
      { q: 'Can I compress screenshots and memes for Discord?', a: 'Yes. PNG screenshots from games can be several megabytes. Wyori shrinks them by 80% while keeping text and UI elements perfectly readable in Discord chat.' },
    ],
    useCase: 'Discord gaming screenshots, artwork sharing, meme drops without Discord Nitro.',
  },
  'whatsapp': {
    slug: 'compress-image-for-whatsapp',
    targetKB: 300,
    pageTitle: 'Compress Image for WhatsApp',
    pageHeading: 'Compress Image for WhatsApp (Send HD Without Blur)',
    pageSubtitle: 'Optimize your photos before sending on WhatsApp so WhatsApp algorithm does not ruin their quality. 100% free.',
    metaTitle: 'Compress Image for WhatsApp Online — Prevent WhatsApp Blur | Wyori',
    metaDescription: 'Compress image for WhatsApp online. Pre-optimize photos so WhatsApp compression doesn\'t destroy details. Free in-browser tool.',
    keywords: [
      'compress image for whatsapp',
      'whatsapp image compressor',
      'reduce image size for whatsapp status',
      'compress photo for whatsapp profile',
      'send clear photos on whatsapp',
    ],
    faq: [
      { q: 'Why does WhatsApp blur my photos when I send them?', a: 'WhatsApp applies aggressive automatic compression when transmitting photos. By pre-compressing with Wyori to an optimal resolution and file size, you bypass WhatsApp destructive re-encoding and preserve clarity.' },
      { q: 'Can I compress photos for WhatsApp DP and Status?', a: 'Yes. WhatsApp Status and profile pictures look much cleaner and load instantly when pre-optimized.' },
    ],
    useCase: 'WhatsApp status updates, profile pictures, client messaging, group photos.',
  },
}
