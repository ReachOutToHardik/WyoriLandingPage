/** Page copy for tools whose interface is a client component (PDF tools, voice recorder). */
export interface ToolPageContent {
  path: string
  name: string
  /** <title> without the " | Wyori" suffix — keep under ~52 characters */
  title: string
  /** meta description — keep under ~160 characters */
  description: string
  category: 'BusinessApplication' | 'MultimediaApplication' | 'UtilitiesApplication'
  intro: { heading: string; paragraphs: string[] }
  steps: { title: string; body: string }[]
  useCases: string[]
  faqs: { q: string; a: string }[]
}

const PRIVATE = 'No. The file is processed in your browser on your own device and is never uploaded to a server.'

export const TOOL_CONTENT: Record<string, ToolPageContent> = {
  'merge-pdf': {
    path: '/tools/merge-pdf',
    name: 'Merge PDF',
    title: 'Merge PDF Files Online Free, No Upload',
    description: 'Combine several PDFs into one file in the order you choose. Free, no signup, and your documents never leave your device.',
    category: 'BusinessApplication',
    intro: {
      heading: 'Combine PDFs into one document',
      paragraphs: [
        'Merging is the quickest way to send one tidy file instead of five attachments: a signed contract plus its annexes, scanned receipts for an expense claim, or chapters of a report.',
        'Add the PDFs, put them in the right order with the ▲ ▼ buttons, and download a single PDF. Every page keeps its original size and quality, because the pages are copied, not re-printed.',
      ],
    },
    steps: [
      { title: 'Add your PDFs', body: 'Choose or drop two or more PDF files. You can add more later.' },
      { title: 'Set the order', body: 'Use ▲ ▼ to move files up or down; the first file becomes the first pages.' },
      { title: 'Merge and download', body: 'Press Merge and download the combined PDF.' },
    ],
    useCases: [
      'Join a contract and its annexes into one file',
      'Combine scanned receipts for an expense claim',
      'Put application documents into a single upload',
      'Merge chapters or sections of a report',
      'Combine payslips or bank statements for a loan application',
      'Bundle lecture notes into one file for printing',
    ],
    faqs: [
      { q: 'Is there a limit on how many PDFs I can merge?', a: 'There is no fixed limit. Very large files (hundreds of MB in total) need a lot of memory, so merge those on a computer rather than a phone.' },
      { q: 'Does merging reduce quality?', a: 'No. Pages are copied as they are, so text, images and links keep their original quality.' },
      { q: 'Can I merge password-protected PDFs?', a: 'Remove the password first with Unlock PDF (you need to know it), then merge.' },
      { q: 'Are my files uploaded?', a: PRIVATE },
    ],
  },
  'split-pdf': {
    path: '/tools/split-pdf',
    name: 'Split PDF',
    title: 'Split PDF: Extract Pages Online Free',
    description: 'Extract the pages you need into a new PDF, or split every page into its own file. Real page previews, free, nothing uploaded.',
    category: 'BusinessApplication',
    intro: {
      heading: 'Take only the pages you need',
      paragraphs: [
        'Splitting a PDF lets you send just the relevant part of a long document: one chapter of a book, the signed page of a contract, or a single month from a year of statements.',
        'Wyori shows a real preview of every page. Click the pages you want or type ranges such as 1-3, 5, 8-10, then extract them into one PDF. Or split the whole document into one PDF per page, downloaded together as a ZIP file.',
      ],
    },
    steps: [
      { title: 'Add the PDF', body: 'Choose or drop the PDF. Page previews appear in a few seconds.' },
      { title: 'Pick the pages', body: 'Click the previews or type page numbers and ranges like 2-4, 7.' },
      { title: 'Extract or split', body: 'Download the selected pages as one PDF, or every page as its own PDF in a ZIP.' },
    ],
    useCases: [
      'Send only the signed page of a contract',
      'Pull one chapter out of an e-book or report',
      'Separate a scanned batch into individual documents',
      'Share one month from a long bank statement',
      'Make one file per page for uploading to a portal',
      'Remove an appendix by extracting everything else',
    ],
    faqs: [
      { q: 'How do I extract specific pages from a PDF?', a: 'Add the PDF, select the pages by clicking their previews or typing ranges (for example 1-3, 6), then press Extract. The selected pages are saved as one new PDF in their original order.' },
      { q: 'Can I split a PDF into single pages?', a: 'Yes. "Split every page into its own PDF" creates one file per page and downloads them together as a ZIP.' },
      { q: 'Does splitting change the quality?', a: 'No. Pages are copied without being re-rendered, so text stays sharp and searchable.' },
      { q: 'Are my files uploaded?', a: PRIVATE },
    ],
  },
  'pdf-to-image': {
    path: '/tools/pdf-to-image',
    name: 'PDF to Image',
    title: 'PDF to JPG or PNG: Convert Pages Free',
    description: 'Convert PDF pages to JPG or PNG images at up to 300 DPI. Pick pages, download one image or a ZIP. Free and private, nothing uploaded.',
    category: 'BusinessApplication',
    intro: {
      heading: 'Turn PDF pages into images',
      paragraphs: [
        'Images are easier to share than PDFs on WhatsApp, Instagram, slides and websites, and many upload forms only accept JPG or PNG. This tool renders each page exactly as it looks in a PDF viewer, using pdf.js, the PDF engine built into Firefox.',
        'Choose PNG for crisp text and diagrams, or JPG for smaller files with photos. 150 DPI is sharp on screens; 300 DPI is print quality.',
      ],
    },
    steps: [
      { title: 'Add the PDF', body: 'Drop a PDF and wait for the page previews.' },
      { title: 'Choose format and DPI', body: 'PNG or JPG, at 72, 150 or 300 DPI. Select the pages you want.' },
      { title: 'Download', body: 'Save a single page as an image, or all selected pages as a ZIP.' },
    ],
    useCases: [
      'Post a page of a PDF on WhatsApp or Instagram',
      'Upload a certificate to a form that only accepts JPG',
      'Put a PDF page into a presentation or document',
      'Create thumbnails for a website',
      'Share a single page without sending the whole PDF',
      'Turn a scanned PDF back into photos',
    ],
    faqs: [
      { q: 'Should I choose JPG or PNG?', a: 'PNG keeps text and line art perfectly sharp. JPG makes smaller files and is better for pages that are mostly photos.' },
      { q: 'What DPI should I use?', a: '72 DPI for quick previews, 150 DPI for sharp images on screens, 300 DPI for printing. Higher DPI means larger files and slower conversion.' },
      { q: 'Can I convert all pages at once?', a: 'Yes. All pages are selected by default; download them together as a ZIP of numbered images.' },
      { q: 'What about password-protected PDFs?', a: 'Remove the password with Unlock PDF first (you need to know it), then convert.' },
      { q: 'Are my files uploaded?', a: PRIVATE },
    ],
  },
  'image-to-pdf': {
    path: '/tools/image-to-pdf',
    name: 'Image to PDF',
    title: 'JPG to PDF: Convert Images to PDF Free',
    description: 'Turn JPG, PNG and WebP photos into one PDF, one image per page at full quality. Free, no signup, images never leave your device.',
    category: 'BusinessApplication',
    intro: {
      heading: 'Put photos and scans into one PDF',
      paragraphs: [
        'Many forms and email workflows want a single PDF instead of a pile of photos: ID documents, receipts, handwritten notes or screenshots.',
        'Add your images in any order and each becomes one page, sized to the image so nothing is cropped or squashed. JPG and PNG are placed as they are; WebP, GIF, BMP and AVIF are converted to PNG first so they work too.',
      ],
    },
    steps: [
      { title: 'Add images', body: 'Choose or drop JPG, PNG, WebP or other images. Add more at any time.' },
      { title: 'Check the list', body: 'Remove any image you do not want with ×.' },
      { title: 'Convert and download', body: 'Press Convert and download one PDF with one image per page.' },
    ],
    useCases: [
      'Send photos of ID documents as one PDF',
      'Turn phone scans of receipts into an expense file',
      'Combine screenshots into a single document',
      'Submit handwritten homework as a PDF',
      'Make a simple photo booklet',
      'Upload images to a form that only accepts PDF',
    ],
    faqs: [
      { q: 'Which image formats are supported?', a: 'JPG and PNG directly, plus WebP, GIF, BMP and AVIF (converted to PNG automatically). HEIC photos from iPhones need converting to JPG first, or set the iPhone camera to "Most Compatible".' },
      { q: 'Is the image quality reduced?', a: 'No. JPG and PNG images are embedded unchanged, and each page matches the image size.' },
      { q: 'Can I put several images in one PDF?', a: 'Yes. Every image you add becomes its own page in a single PDF.' },
      { q: 'Are my images uploaded?', a: PRIVATE },
    ],
  },
  'rotate-pdf': {
    path: '/tools/rotate-pdf',
    name: 'Rotate PDF',
    title: 'Rotate PDF Pages Online Free',
    description: 'Fix sideways or upside-down PDFs: rotate every page by 90°, 180° or 270° and save it permanently. Free, nothing uploaded.',
    category: 'BusinessApplication',
    intro: {
      heading: 'Fix sideways and upside-down PDFs',
      paragraphs: [
        'Scanners and phone apps often save pages the wrong way round. Rotating in a viewer only changes how you see it once; this tool saves the rotation into the file, so it opens the right way for everyone.',
        'Choose 90° clockwise, 180° or 270° (90° anticlockwise). The rotation is applied to every page and the content itself is not re-rendered, so text stays sharp and selectable.',
      ],
    },
    steps: [
      { title: 'Add the PDF', body: 'Choose or drop the PDF that is sideways or upside down.' },
      { title: 'Pick the angle', body: '90° for sideways pages, 180° for upside-down pages, 270° to turn the other way.' },
      { title: 'Save', body: 'Download the rotated PDF. The new orientation is permanent.' },
    ],
    useCases: [
      'Fix a scan that came out sideways',
      'Turn an upside-down document the right way',
      'Rotate landscape slides for printing',
      'Correct phone-scanner PDFs before emailing',
      'Fix orientation before merging PDFs',
      'Prepare pages for a portal upload',
    ],
    faqs: [
      { q: 'Is the rotation permanent?', a: 'Yes. It is saved in the PDF, so it opens correctly in every viewer.' },
      { q: 'Does rotating reduce quality?', a: 'No. Only the page orientation changes; text and images are untouched.' },
      { q: 'Can I rotate only some pages?', a: 'This tool rotates every page. To fix a single page, extract it with Split PDF, rotate it, and merge the files again.' },
      { q: 'Are my files uploaded?', a: PRIVATE },
    ],
  },
  'delete-pdf-pages': {
    path: '/tools/delete-pdf-pages',
    name: 'Delete PDF Pages',
    title: 'Delete Pages from PDF Online Free',
    description: 'Remove blank, duplicate or unwanted pages from a PDF using real page previews, then save a clean copy. Free, nothing uploaded.',
    category: 'BusinessApplication',
    intro: {
      heading: 'Remove the pages you do not need',
      paragraphs: [
        'Scanned documents often include blank backs, duplicates or cover sheets, and long reports have pages you would rather not share. Deleting them makes the file smaller and easier to read.',
        'Every page is shown as a real preview. Click the ones to remove (or type numbers like 2, 7-9), check that the right pages are marked, and download the PDF without them.',
      ],
    },
    steps: [
      { title: 'Add the PDF', body: 'Choose or drop the PDF and wait for the previews.' },
      { title: 'Mark pages', body: 'Click pages to mark them for deletion, or type page numbers and ranges.' },
      { title: 'Save', body: 'Download the cleaned PDF. The original file is not changed.' },
    ],
    useCases: [
      'Remove blank pages from a double-sided scan',
      'Delete duplicate pages from a merged file',
      'Take out cover sheets and separators',
      'Remove private pages before sharing a report',
      'Shrink a PDF to fit an upload limit',
      'Drop an appendix you do not need',
    ],
    faqs: [
      { q: 'How do I delete a page from a PDF?', a: 'Add the PDF, click the page preview to mark it (or type its number), then press Delete and download. The new PDF has every other page in the same order.' },
      { q: 'Can I delete several pages at once?', a: 'Yes. Mark as many as you like, or type ranges such as 3-5, 9.' },
      { q: 'Is the original file changed?', a: 'No. You download a new copy; your original PDF stays as it was.' },
      { q: 'Are my files uploaded?', a: PRIVATE },
    ],
  },
  'add-watermark': {
    path: '/tools/add-watermark',
    name: 'Add Watermark to PDF',
    title: 'Add Watermark to PDF Online Free',
    description: 'Stamp a diagonal text watermark such as CONFIDENTIAL or DRAFT on every PDF page, with adjustable size and opacity. Free, nothing uploaded.',
    category: 'BusinessApplication',
    intro: {
      heading: 'Mark documents as confidential, draft or copy',
      paragraphs: [
        'A watermark tells readers how a document may be used and discourages copying: CONFIDENTIAL on internal reports, DRAFT on work in progress, SAMPLE on previews, or your name on documents you send for review.',
        'Type the text, adjust the font size and opacity, and the watermark is placed diagonally across the centre of every page.',
      ],
    },
    steps: [
      { title: 'Add the PDF', body: 'Choose or drop the PDF you want to mark.' },
      { title: 'Type and adjust', body: 'Enter the watermark text, then set the size and how see-through it is.' },
      { title: 'Download', body: 'Save the watermarked copy. Your original stays unchanged.' },
    ],
    useCases: [
      'Mark internal reports as CONFIDENTIAL',
      'Label drafts before sending them for review',
      'Stamp SAMPLE on previews of paid documents',
      'Add your name to documents shared with recruiters',
      'Mark copies of ID documents with their purpose',
      'Brand PDFs you share publicly',
    ],
    faqs: [
      { q: 'Can I change the watermark size and transparency?', a: 'Yes. Use the size and opacity sliders before saving; 20–30% opacity keeps the text underneath readable.' },
      { q: 'Where does the watermark appear?', a: 'Diagonally (at 45°) across the centre of every page.' },
      { q: 'Can a watermark be removed?', a: 'Anyone with PDF editing software can remove a text watermark, so treat it as a label, not as security. Use Protect PDF if you need to restrict who can open the file.' },
      { q: 'Are my files uploaded?', a: PRIVATE },
    ],
  },
  'add-page-numbers': {
    path: '/tools/add-page-numbers',
    name: 'Add Page Numbers to PDF',
    title: 'Add Page Numbers to PDF Online Free',
    description: 'Number every page of a PDF in the footer, centred or right-aligned, in formats like "Page 1 of 10". Free and private, nothing uploaded.',
    category: 'BusinessApplication',
    intro: {
      heading: 'Number your pages in seconds',
      paragraphs: [
        'Page numbers make long documents easier to discuss, print and reference: theses, contracts, manuals and merged reports.',
        'Choose a format such as "Page {n} of {total}" or just "{n}", pick centre or right alignment, and every page gets its number in the footer.',
      ],
    },
    steps: [
      { title: 'Add the PDF', body: 'Choose or drop the PDF to number.' },
      { title: 'Choose the format', body: 'Use {n} for the page number and {total} for the page count, and pick centre or right.' },
      { title: 'Download', body: 'Save the numbered copy.' },
    ],
    useCases: [
      'Number a thesis or project report',
      'Add page numbers after merging PDFs',
      'Make contracts easy to reference in discussion',
      'Prepare a manual or handout for printing',
      'Number scanned documents for an archive',
      'Meet submission rules that require page numbers',
    ],
    faqs: [
      { q: 'What formats can I use?', a: 'Any text with {n} for the current page and {total} for the number of pages, for example "Page {n} of {total}", "{n} / {total}" or just "{n}".' },
      { q: 'Where are the numbers placed?', a: 'In the footer of every page, centred or right-aligned.' },
      { q: 'Will this cover existing footer text?', a: 'The number is placed about 20 points from the bottom edge. If your document already has text there, check the result before sharing.' },
      { q: 'Are my files uploaded?', a: PRIVATE },
    ],
  },
  'protect-pdf': {
    path: '/tools/protect-pdf',
    name: 'Protect PDF',
    title: 'Protect PDF with a Password (AES-256)',
    description: 'Add a password to any PDF with real AES-256 encryption. The file is encrypted in your browser and never uploaded. Free, no signup.',
    category: 'BusinessApplication',
    intro: {
      heading: 'Real AES-256 encryption, done on your device',
      paragraphs: [
        'A password stops anyone who receives or finds the file from opening it: useful for bank statements, ID scans, payslips, medical reports and contracts.',
        'Wyori encrypts with AES-256, the strongest standard PDF encryption, using qpdf compiled to WebAssembly. The unprotected file never leaves your browser.',
      ],
    },
    steps: [
      { title: 'Add the PDF', body: 'Choose or drop the PDF to protect.' },
      { title: 'Set a password', body: 'Type it twice. Use at least 10 characters.' },
      { title: 'Download', body: 'Save the protected PDF and share the password separately.' },
    ],
    useCases: [
      'Email bank statements or payslips safely',
      'Protect scans of ID documents',
      'Share medical reports privately',
      'Lock contracts before sending them',
      'Protect files stored on shared drives',
      'Send documents over chat apps more safely',
    ],
    faqs: [
      { q: 'How strong is the protection?', a: 'The PDF is encrypted with AES-256 (PDF security handler revision 6), the strongest standard PDF encryption. It opens in Adobe Acrobat, Chrome, Edge, Firefox and Mac Preview after the password is entered.' },
      { q: 'What if I forget the password?', a: 'It cannot be recovered; real encryption has no back door. Keep an unprotected copy or store the password in a password manager.' },
      { q: 'Can I protect a PDF that already has a password?', a: 'Unlock it first with Unlock PDF, then protect it with the new password.' },
      { q: 'Is my file uploaded?', a: PRIVATE },
    ],
  },
  'unlock-pdf': {
    path: '/tools/unlock-pdf',
    name: 'Unlock PDF',
    title: 'Unlock PDF: Remove a Password You Know',
    description: 'Remove the password from a PDF when you know it, so it opens without asking. Runs in your browser, the file is never uploaded. Free.',
    category: 'BusinessApplication',
    intro: {
      heading: 'Stop typing the same password every time',
      paragraphs: [
        'Banks, payroll systems and telecom companies often send statements as password-protected PDFs. Once you have them, entering the password every time is a chore, and some apps cannot open protected files at all.',
        'Enter the password once and download a copy without it. The password is checked for real: a wrong password is rejected, so this cannot be used on files you are not allowed to open.',
      ],
    },
    steps: [
      { title: 'Add the protected PDF', body: 'Choose or drop the locked file.' },
      { title: 'Enter its password', body: 'Type the password you use to open it.' },
      { title: 'Download', body: 'Save an unlocked copy that opens without a password.' },
    ],
    useCases: [
      'Remove the password from bank statements',
      'Unlock payslips for a loan application',
      'Open protected PDFs in apps that cannot handle passwords',
      'Merge or split documents that were locked',
      'Archive statements without passwords',
      'Print protected PDFs more easily',
    ],
    faqs: [
      { q: 'Can I unlock a PDF without the password?', a: 'No. You need the password that opens the file; this tool removes protection you already have access to.' },
      { q: 'What happens if I type the wrong password?', a: 'You will see "That password is not correct for this PDF" and nothing is changed.' },
      { q: 'Is the unlocked file the same quality?', a: 'Yes. Only the encryption is removed; pages, text and images are identical.' },
      { q: 'Is my file uploaded?', a: PRIVATE },
    ],
  },
  'voice-recorder': {
    path: '/tools/voice-recorder',
    name: 'Voice Recorder',
    title: 'Online Voice Recorder: Record & Save MP3',
    description: 'Record your voice with your microphone and download it as a real MP3. Free, no signup, and the recording never leaves your device.',
    category: 'MultimediaApplication',
    intro: {
      heading: 'Record in your browser, save as MP3',
      paragraphs: [
        'Record voice notes, interview answers, a quick podcast intro or pronunciation practice without installing an app. Allow microphone access, press Start, and press Stop when you are done.',
        'Your browser records in its own format (WebM or MP4), so Wyori converts the recording to a genuine MP3 on your device before you download it. MP3 plays on every phone, computer and car stereo.',
      ],
    },
    steps: [
      { title: 'Allow the microphone', body: 'Press Start Recording and allow microphone access when the browser asks.' },
      { title: 'Record', body: 'Speak, then press Stop. Listen to the recording right away.' },
      { title: 'Download MP3', body: 'Download the MP3. Trim or boost it in the Audio Cutter or Volume Booster if needed.' },
    ],
    useCases: [
      'Record a voice note to send by email',
      'Practise a speech or presentation',
      'Record interview or audition answers',
      'Capture a quick idea or reminder',
      'Practise pronunciation in a new language',
      'Record a podcast intro or voice-over',
    ],
    faqs: [
      { q: 'Is the download a real MP3?', a: 'Yes. The recording is converted to MP3 at 128 kbps (ideal for speech) on your device before download.' },
      { q: 'Why can I not record?', a: 'The browser needs microphone permission. If you blocked it, allow the microphone for this site in your browser settings and reload the page.' },
      { q: 'Does it work on phones?', a: 'Yes, in Chrome on Android and Safari on iPhone. Keep the page open while recording.' },
      { q: 'Is my recording uploaded?', a: 'No. It is recorded and converted on your device and never sent to a server.' },
    ],
  },
}
