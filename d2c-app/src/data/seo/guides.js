// Guides: /guides/<slug>. Practical long-form pages; no promised results.
const guides = [
  {
    slug: 'how-to-start-a-d2c-brand-as-a-manufacturer', name: 'Start a D2C brand as a manufacturer',
    title: 'How to Start a D2C Brand as a Manufacturer',
    h1: 'How to start a D2C brand when you already make the product',
    description: 'A step-by-step plan for Indian manufacturers to start a D2C brand: range, name, licences, store, payments, shipping and ads.',
    intro: 'A D2C brand means selling under your own name straight to the person who uses the product. A manufacturer already has supply and cost control; what is missing is a brand, a store and a way to reach buyers.',
    sections: [
      { h: '1. Choose a narrow first range', p: 'Pick a few products that are easy to explain, have margin and can be restocked quickly. A narrow range keeps photos, stock and ads manageable.' },
      { h: '2. Name it and check the name', p: 'Choose a name that is easy to say and spell. Search for existing businesses and trademarks, and buy the domain.' },
      { h: '3. Get paperwork in order', p: 'Arrange GST as applicable, a business bank account and category licences such as FSSAI, cosmetic or BIS certification.' },
      { h: '4. Work out unit economics', p: 'Selling price minus product, packing, shipping, payment fee, expected returns, ad cost per order and any service fee. If the result is negative, raise order value before spending on ads.' },
      { h: '5. Build the store', p: 'Product pages with real photos, prices, delivery time and policies. Test a full order on a phone.' },
      { h: '6. Launch small and learn', p: 'Run a modest ad test, confirm COD orders, read the numbers weekly and improve one thing at a time.' },
    ],
    faqs: [['How long does a first launch take?', 'A store can often be ready in about two weeks once details are complete. Finding products and messages that sell takes longer.'], ['Should I stop wholesale?', 'No. Most makers keep wholesale income while the direct channel grows.']],
  },
  {
    slug: 'amazon-seller-to-own-website', name: 'Amazon seller to own website',
    title: 'Amazon or Flipkart Seller to Own Website',
    h1: 'Selling on marketplaces already? Add your own store',
    description: 'How marketplace sellers can start their own website: what carries over, what changes, and how to run both together.',
    intro: 'Marketplaces bring traffic and take a share, and the buyer remains theirs. Your own store is a second channel where you keep the relationship. It does not fill with visitors by itself.',
    sections: [
      { h: 'What carries over', p: 'Product knowledge, proven best sellers, packing routine and stock systems.' },
      { h: 'What changes', p: 'You must bring the traffic, confirm COD, answer customers and earn trust without a marketplace badge.' },
      { h: 'Follow marketplace rules', p: 'Do not use marketplace customer data or inserts to pull their buyers away if your seller agreement forbids it. Build your own audience through your ads and content.' },
      { h: 'Run both', p: 'Share stock carefully to avoid overselling, keep prices consistent with your agreements and give the website something of its own, such as bundles.' },
    ],
    faqs: [['Will my marketplace reviews move to my website?', 'No. Reviews belong to that platform. Collect new genuine reviews on your store.'], ['Should prices match?', 'Check your agreements and compare net earnings; bundles let the website offer value without a price war.']],
  },
  {
    slug: 'd2c-unit-economics', name: 'D2C unit economics',
    title: 'D2C Unit Economics with a Worked Example',
    h1: 'Unit economics: what one order really earns',
    description: 'Worked example of D2C profit per order in India: product cost, packing, shipping, gateway fee, returns, ads and service fee.',
    intro: 'Revenue can rise while money disappears. Work out one order before you scale. The figures below are an illustration, not a forecast.',
    sections: [
      { h: 'An illustrative order', p: 'Take an order value of ₹899.', list: ['Product cost: ₹270', 'Packing: ₹25', 'Forward shipping: ₹80', 'Payment or COD charge: ₹25', 'Allowance for refused and returned parcels: ₹60', 'Ad cost per order: ₹250', 'Per-shipped-order service fee on Gold or Platinum: ₹40 plus GST (₹47.20)', 'Left over: about ₹142, before fixed costs and GST treatment'] },
      { h: 'The levers', p: 'Bundles raise order value. Prepaid share lowers refusals. Lighter packing lowers freight. Better product pages lower ad cost per order.' },
      { h: 'Review weekly', p: 'Use your own shipped, delivered and returned figures, not orders placed. Ask your accountant how GST applies to your prices.' },
    ],
    faqs: [['What is a good margin per order?', 'There is no single figure. It must cover fixed costs and leave profit after real returns.'], ['Why count shipped orders?', 'Courier charges, and the per-order fee on Gold and Platinum, apply once an order ships, even if it later returns.']],
  },
  {
    slug: 'reduce-cod-rto', name: 'Reduce COD returns',
    title: 'How to Reduce COD Returns (RTO)',
    h1: 'How to reduce RTO on cash on delivery orders',
    description: 'Practical ways to lower return-to-origin on COD: confirmation, address checks, fast dispatch, prepaid incentives and honest pages.',
    intro: 'Return to origin means the parcel comes back undelivered and you pay freight twice. It can be reduced, not removed.',
    sections: [
      { h: 'Before dispatch', p: 'Confirm each COD order, verify pincode and phone, and cancel obvious duplicates.' },
      { h: 'Speed', p: 'Dispatch quickly and send tracking. Interest fades with every day of waiting.' },
      { h: 'Payment mix', p: 'Offer a small prepaid discount or partial advance, especially for costly items.' },
      { h: 'Expectations', p: 'Accurate photos, sizes and delivery time prevent refusals at the door.' },
      { h: 'Measure', p: 'Track RTO by pincode, product and campaign, and act where it clusters.' },
    ],
    faqs: [['Should I remove COD?', 'Removing it often lowers orders for a new brand. Test controls first.'], ['Is RTO the same as a customer return?', 'No. RTO is never delivered; a customer return happens after delivery.']],
  },
  {
    slug: 'shopify-vs-marketplace', name: 'Own store vs marketplace',
    title: 'Own Shopify Store or Marketplace?',
    h1: 'Own store or marketplace: which suits you?',
    description: 'Compare a Shopify store with Amazon or Flipkart on traffic, fees, customer data, control and effort.',
    intro: 'They solve different problems. A marketplace rents you demand; your store builds an asset that needs demand brought to it.',
    sections: [
      { h: 'Marketplace', p: 'Ready traffic and trust, commissions and fees, limited control of page and buyer relationship, direct comparison with rivals.' },
      { h: 'Own store', p: 'Your design, pricing and customer list; you pay for traffic and do the trust building.' },
      { h: 'Choosing', p: 'If your product needs explanation or earns repeat purchase, your own store has more to gain. If it is a commodity bought by price, marketplaces may stay primary. Many sellers use both.' },
    ],
    faqs: [['Which is cheaper?', 'Compare net earnings per order including ads and fees; neither is free.']],
  },
  {
    slug: 'meta-ads-budget-for-new-brand', name: 'Meta ads starting budget',
    title: 'Meta Ads Budget for a New D2C Brand',
    h1: 'How to decide a starting budget for Meta ads',
    description: 'Plan a Meta ads test budget from your margin: break-even cost per order, test size, when to stop and when to scale.',
    intro: 'Start from your margin, not from what others spend.',
    sections: [
      { h: 'Find break-even cost per order', p: 'It is what remains of an order after all costs except ads. Pay more than that and each order loses money.' },
      { h: 'Size the test', p: 'Allow enough spend per creative to see several multiples of your break-even cost before judging it. Spread too thin and nothing is learned.' },
      { h: 'Stop rules', p: 'Decide in advance when an ad is paused, for example clicks without add to cart after a set spend.' },
      { h: 'Scaling', p: 'Raise budgets gradually and watch delivered orders, not just orders placed.' },
    ],
    faqs: [['Can I start with a very small budget?', 'Yes, but learning is slower. Never spend money you cannot afford to lose on a test.']],
  },
  {
    slug: 'product-photography-on-phone', name: 'Product photos on a phone',
    title: 'Product Photography with a Phone',
    h1: 'Product photos that sell, using your phone',
    description: 'Simple phone photography for online stores: light, background, angles, size reference and file checks.',
    intro: 'Clear beats fancy. A window, a plain sheet and a steady hand are enough to begin.',
    sections: [
      { h: 'Light', p: 'Use soft daylight from the side and switch off mixed indoor bulbs.' },
      { h: 'Shots for each product', p: 'Cover these five.', list: ['Front on plain background', 'Back or side', 'Close-up of material or texture', 'In use or worn', 'Size reference'] },
      { h: 'Consistency', p: 'Same background, angle and crop across a collection makes a small brand look organised.' },
      { h: 'Honesty', p: 'Keep colours true. Heavy filters cause returns.' },
    ],
    faqs: [['Do I need a studio?', 'Not to start. Invest in a shoot for products that have already proven they sell.']],
  },
  {
    slug: 'gst-and-licences-checklist', name: 'GST and licence checklist',
    title: 'GST and Licence Checklist for D2C Brands',
    h1: 'Paperwork checklist before your first online sale',
    description: 'Checklist for a new D2C brand in India: GST, business bank account, category licences, labels, policies and records.',
    intro: 'A general checklist, not legal or tax advice. Confirm each item with a chartered accountant or compliance consultant.',
    sections: [
      { h: 'Business basics', p: 'Arrange these first.', list: ['PAN and business registration as suits you', 'GST registration where required', 'Business bank account', 'Trademark search and application'] },
      { h: 'Category licences', p: 'Food needs FSSAI; cosmetics need licensed manufacture; toys, several footwear and electronics types need BIS; ayurvedic products need AYUSH-related licensing.' },
      { h: 'Website', p: 'Publish contact details, shipping, return, privacy and terms pages, and grievance information as the e-commerce rules require.' },
      { h: 'Labels and records', p: 'Legal metrology declarations on packaged goods, invoices and stock records.' },
    ],
    faqs: [['Is GST compulsory to sell online?', 'It depends on what you sell, turnover and where and how you sell. Ask a chartered accountant.']],
  },
  {
    slug: 'first-90-days', name: 'The first 90 days',
    title: 'The First 90 Days of a D2C Brand',
    h1: 'What happens in the first 90 days',
    description: 'A realistic 90-day plan for a new D2C brand: setup, launch, testing, fixing returns and repeat purchases.',
    intro: 'The first quarter is for finding what works. Treat targets as aims, not promises.',
    sections: [
      { h: 'Days 1 to 15: set up', p: 'Range, photos, store, payments, shipping, tracking and policies.' },
      { h: 'Days 16 to 45: test', p: 'Small ad tests across products and messages; confirm every COD order; fix checkout and page problems.' },
      { h: 'Days 46 to 75: concentrate', p: 'Move budget to what earns a margin, add bundles and address return reasons.' },
      { h: 'Days 76 to 90: retain', p: 'Ask for reviews, message consented buyers and plan the next stock cycle.' },
    ],
    faqs: [['Will I be profitable in 90 days?', 'Nobody can promise that. It depends on product, price, stock, budget and execution.']],
  },
  {
    slug: 'd2c-agency-vs-d2c-partner', name: 'Agency retainer vs per-order',
    title: 'Agency Retainer or D2C Partner?',
    h1: 'Monthly retainer agency or setup-fee D2C partner',
    description: 'Compare a monthly retainer agency with a setup-fee D2C model: costs, incentives, ownership and questions to ask.',
    intro: 'Ask any provider the same questions and compare the answers in writing.',
    sections: [
      { h: 'Retainer agency', p: 'A fixed monthly bill, usually for ads or marketing alone. Store, shipping and operations may be separate.' },
      { h: 'Our model', p: 'A setup fee, no monthly retainer or marketing fee, and on Gold and Platinum plans ₹40 plus GST per shipped order. Silver has no per-order fee.' },
      { h: 'Questions to ask', p: 'Before signing with anyone, get answers to these.', list: ['What exactly is included?', 'Who owns the ad account, store and data?', 'What costs are extra?', 'How do I stop, and what is refunded?', 'What is promised about results, in writing?'] },
    ],
    faqs: [['Which costs less?', 'It depends on order volume. At high volume per-order fees add up, so compare using your own expected orders.']],
  },
];

// Deeper sections, appended to each guide above
const more = {
  "how-to-start-a-d2c-brand-as-a-manufacturer": [
    [
      "What a manufacturer already has",
      "You know your cost per unit, your defect rate and how fast you can restock. Most new brands lack exactly this. Use it: hold quality steady, offer sizes or packs a reseller would not, and fix product complaints at the source."
    ],
    [
      "What is new for you",
      "Selling one unit at a time to a stranger is different from selling cartons to a dealer. Someone has to answer messages the same day, pack single parcels without mistakes, handle refusals and keep stock counts correct. Name a person for each job before launch."
    ],
    [
      "Protect your existing business",
      "Tell important trade buyers what you are doing if your agreement calls for it. Consider a separate brand name or range so your dealers do not feel undercut, and avoid selling another company’s design under your label."
    ],
    [
      "Signs you are ready to launch",
      "Check these before spending on ads.",
      [
        "A test order placed on a phone reaches the courier without help",
        "Every listed variant is physically in stock",
        "Return and delivery terms are written on the site",
        "You know the most you can pay in ads for one order"
      ]
    ]
  ],
  "amazon-seller-to-own-website": [
    [
      "Start with your best sellers",
      "Do not copy the whole catalogue. Take the products with the best reviews and margin, rewrite the descriptions for your own page and shoot photos that show what the marketplace grid could not."
    ],
    [
      "Why buyers would choose your site",
      "Give a reason: a bundle, a wider range of sizes or colours, gift packing, direct WhatsApp help or new designs first. Without one, many buyers will keep ordering where they already have an account."
    ],
    [
      "Costs that replace commission",
      "You stop paying commission on website orders but start paying for ads, the gateway, shipping at your own rates, Shopify and support time. Compare net earnings per order on both channels before shifting effort."
    ],
    [
      "Stock and operations",
      "One stock pool sold in two places needs discipline. Update counts daily or connect an inventory tool, and keep a buffer on fast movers so neither channel oversells."
    ]
  ],
  "d2c-unit-economics": [
    [
      "Break-even ad cost",
      "In the example, the amount left before ads is ₹142.80 plus ₹250, about ₹392. That is the most one order can pay for ads before it loses money, ignoring fixed costs. If your campaigns cost more per order, change price, bundle or creative before raising spend."
    ],
    [
      "Orders placed are not orders earned",
      "Ten COD orders may become eight deliveries. Freight is paid on the refused ones, and packing may be lost. Always compute profit on delivered and kept orders, then divide your total ad spend by that number."
    ],
    [
      "Fixed costs still exist",
      "Shopify plan, apps, a part-time packer, photography and your setup fee must be recovered from the margin of all orders together. Divide monthly fixed costs by the per-order margin to see how many orders you need to cover them."
    ]
  ],
  "reduce-cod-rto": [
    [
      "Why parcels come back",
      "The common reasons are impulse orders, wrong or incomplete addresses, slow delivery, buyers not reachable, and a product that looks different in the ad from what they expected. Each has a different fix, so record the reason for every return."
    ],
    [
      "A confirmation message that works",
      "Keep it short: product name, amount to pay, delivery address and a clear yes or cancel option. Hold dispatch until the buyer answers, and try a call for high-value orders."
    ],
    [
      "Delivery attempts",
      "Watch failed-delivery notices and contact the buyer the same day. Many parcels are lost only because nobody followed up before the courier sent them back."
    ]
  ],
  "shopify-vs-marketplace": [
    [
      "Who owns the customer",
      "On your own store you have the buyer’s contact and, with consent, can reach them again. On a marketplace the platform controls that relationship and its rules on contact are strict."
    ],
    [
      "Risk of depending on one channel",
      "A policy change, a fee increase or an account restriction on a single platform can stop sales overnight. A second channel reduces that risk, though ad platforms carry their own version of it."
    ],
    [
      "Effort to expect",
      "A marketplace listing needs catalogue upkeep and marketplace ads. A store needs content, creatives, traffic, support and checkout upkeep. Plan the people before choosing."
    ]
  ],
  "meta-ads-budget-for-new-brand": [
    [
      "A worked illustration",
      "Suppose an order leaves ₹300 before ads. That is your break-even cost per order. Testing three creatives at about ₹900 each, three times break-even, is ₹2,700. This is an example of the method, not a recommended budget."
    ],
    [
      "Read the funnel, not one number",
      "Low clicks point to the creative. Clicks without add to cart point to the product page or price. Carts without purchase point to checkout, payment options or delivery charges. Fix the stage that leaks."
    ],
    [
      "Do not judge too early",
      "Changing budgets and audiences every few hours resets learning and hides what works. Set review days and stick to them unless spend is clearly being wasted."
    ]
  ],
  "product-photography-on-phone": [
    [
      "Setup in five minutes",
      "Place a table beside a window, use white chart paper as a sweep, and put a second white sheet opposite the window to soften shadows. Wipe the lens and use the main camera rather than digital zoom."
    ],
    [
      "File checks before upload",
      "Use square or a consistent portrait crop, keep the product large in the frame, avoid heavy compression from forwarding on chat apps and give each file a descriptive name and alt text."
    ],
    [
      "Short videos",
      "A ten-second clip that shows texture, size in hand or how it is used often answers more questions than another still. Record vertically for ads and reels."
    ]
  ],
  "gst-and-licences-checklist": [
    [
      "Keep records from day one",
      "File invoices, courier statements, gateway settlement reports and return entries monthly. Reconcile COD remittances against delivered orders so missing payments are noticed early."
    ],
    [
      "Customer data",
      "Collect only what you need, say why in your privacy policy, restrict who can export order lists and send marketing only with consent."
    ],
    [
      "Renewals",
      "Licences and registrations expire. Keep one sheet with numbers, dates and reminders, and update the website and labels when anything changes."
    ]
  ],
  "first-90-days": [
    [
      "What to have ready on day one",
      "Stock of every listed variant, packing material, a person for dispatch, a WhatsApp business number and written delivery and return rules."
    ],
    [
      "Numbers to review weekly",
      "Keep one simple sheet.",
      [
        "Ad spend",
        "Orders placed, shipped and delivered",
        "Cost per delivered order",
        "Return and refusal reasons",
        "Products viewed but not bought"
      ]
    ],
    [
      "When to change course",
      "If several creatives and a fair budget bring clicks but no orders, question the price, offer or product before adding budget. A clear no early is cheaper than a slow one."
    ]
  ],
  "d2c-agency-vs-d2c-partner": [
    [
      "An illustrative comparison",
      "At 300 shipped orders in a month, a ₹40 per-order fee is ₹12,000 plus GST. At 1,500 orders it is ₹60,000 plus GST. Set those against the retainer you are quoted, and check what each price includes."
    ],
    [
      "Where incentives differ",
      "A flat retainer is the same whether you sell or not. A per-order fee grows with shipped volume, including orders that later return, so also ask what is done to reduce returns."
    ],
    [
      "Exit terms",
      "Before signing, confirm you keep the store, domain, ad account, pixel and customer list, and how notice and pending invoices work."
    ]
  ]
};

export default guides.map((g) => ({
  ...g,
  sections: [...g.sections, ...(more[g.slug] || []).map(([h, p, list]) => ({ h, p, list }))],
}));
