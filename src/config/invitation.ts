import { reasons } from "./reasons";
import type { InvitationConfig } from "./types";

/**
 * EVERYTHING PERSONAL LIVES HERE.
 *
 * Each text has an English (en) and a Khmer (km) version. Inside any text you can write:
 *   {her}  her name          {my}   your name
 *   {me}   how you call yourself in Khmer    {you}  how you call her in Khmer
 * The 100 reasons are in reasons.ts, next to this file.
 */
export const invitation: InvitationConfig = {
  // Type the names here. While a name is empty, "Beautiful" and "Your secret admirer" are shown.
  herName: { en: "", km: "" },
  myName: { en: "", km: "" },
  khmerPronouns: { me: "បង", you: "អូន" },
  defaultLanguage: "en",

  welcome: {
    greeting: { en: "Hey {her}", km: "សួស្ដី {her}" },
    lines: [
      { en: "I made something special for you.", km: "{me}បានធ្វើអ្វីមួយពិសេសសម្រាប់{you}។" },
      { en: "Are you ready for a little surprise?", km: "តើ{you}ត្រៀមខ្លួនរួចហើយឬនៅ?" },
    ],
    button: { en: "Open your surprise", km: "បើកការភ្ញាក់ផ្អើល" },
  },

  letter: {
    greeting: { en: "Dear {her},", km: "ជូនចំពោះ {her}," },
    paragraphs: [
      {
        en: "I could have sent you a normal message. But you are not a normal message kind of person to me, so I made you this instead.",
        km: "{me}អាចផ្ញើសារធម្មតាមួយក៏បាន។ ប៉ុន្តែសម្រាប់{me} {you}មិនមែនជាមនុស្សធម្មតាទេ ដូច្នេះ{me}បានធ្វើរបស់នេះជូន{you}។",
      },
      {
        en: "Somewhere between our little talks and the way you laugh, my days got brighter. I started saving small stories just so I could tell them to you.",
        km: "ចាប់ពីពេលដែលយើងបាននិយាយគ្នា និងបានឮសំណើចរបស់{you} ថ្ងៃនីមួយៗរបស់{me}កាន់តែភ្លឺស្វាង។ {me}ចាប់ផ្ដើមទុករឿងតូចៗ ដើម្បីយកមកប្រាប់{you}។",
      },
      {
        en: "There is something I want to ask you. But first, take your time, walk through this little world, and smile at least once. That part is for me.",
        km: "{me}មានរឿងមួយចង់សួរ{you}។ ប៉ុន្តែមុននោះ សូមដើរលេងក្នុងពិភពតូចមួយនេះដោយមិនបាច់ប្រញាប់ ហើយញញឹមយ៉ាងហោចណាស់ម្ដង។ ស្នាមញញឹមនោះគឺសម្រាប់{me}។",
      },
    ],
    closing: { en: "Yours, {my}", km: "ដោយក្ដីស្រលាញ់ ពី {my}" },
  },

  quiz: [
    {
      id: "best-part",
      question: { en: "What is the best part of my day?", km: "តើពេលណាជាពេលល្អបំផុតក្នុងថ្ងៃរបស់{me}?" },
      options: [
        { en: "My morning coffee", km: "ពេលផឹកកាហ្វេព្រឹក" },
        { en: "Talking to you", km: "ពេលនិយាយជាមួយ{you}" },
        { en: "Going to bed early", km: "ពេលចូលគេងលឿន" },
        { en: "Finding money in my pocket", km: "ពេលរកឃើញលុយក្នុងហោប៉ៅ" },
      ],
      answer: 1,
      right: { en: "Correct. It isn't even close.", km: "ត្រូវហើយ! គ្មានអ្វីប្រៀបបានទេ។" },
      wrong: { en: "Nice too, but talking to you wins every time.", km: "ក៏ល្អដែរ ប៉ុន្តែការនិយាយជាមួយ{you}ឈ្នះរហូត។" },
    },
    {
      id: "phone",
      question: { en: "What do I do when your name lights up my phone?", km: "តើ{me}ធ្វើអ្វី ពេលឃើញឈ្មោះ{you}លើទូរស័ព្ទ?" },
      options: [
        { en: "Stay very calm", km: "នៅស្ងៀមធម្មតា" },
        { en: "Finish my work first", km: "ធ្វើការឱ្យចប់សិន" },
        { en: "Smile like an idiot", km: "ញញឹមម្នាក់ឯង" },
        { en: "Look for my glasses", km: "រកវ៉ែនតា" },
      ],
      answer: 2,
      right: { en: "Every single time. People have noticed.", km: "រាល់ដងតែម្ដង។ គេចាប់អារម្មណ៍ឃើញហើយ។" },
      wrong: { en: "I wish I were that cool. I smile like an idiot.", km: "{me}មិនអាចធ្វើធម្មតាបានទេ។ {me}ញញឹមម្នាក់ឯង។" },
    },
    {
      id: "superpower",
      question: { en: "What is your secret superpower?", km: "តើអ្វីជាមហិទ្ធិឫទ្ធិសម្ងាត់របស់{you}?" },
      options: [
        { en: "Making a bad day better", km: "ធ្វើឱ្យថ្ងៃមិនល្អក្លាយជាល្អ" },
        { en: "Reading minds", km: "អានចិត្តគេ" },
        { en: "Never being late", km: "មិនដែលមកយឺត" },
        { en: "Flying", km: "ហោះហើរ" },
      ],
      answer: 0,
      right: { en: "Yes. You do it without even trying.", km: "ត្រូវហើយ។ {you}ធ្វើបានដោយមិនដឹងខ្លួនផង។" },
      wrong: { en: "Maybe that too. But mostly, you make bad days better.", km: "ប្រហែលក៏មានដែរ។ ប៉ុន្តែ{you}ពូកែធ្វើឱ្យថ្ងៃមិនល្អក្លាយជាល្អ។" },
    },
    {
      id: "perfect-date",
      question: { en: "What makes a date perfect?", km: "តើអ្វីធ្វើឱ្យការណាត់ជួបល្អឥតខ្ចោះ?" },
      options: [
        { en: "A fancy restaurant", km: "ភោជនីយដ្ឋានប្រណីត" },
        { en: "Perfect weather", km: "អាកាសធាតុល្អ" },
        { en: "A big plan", km: "គម្រោងធំដុំ" },
        { en: "You being there", km: "មាន{you}នៅទីនោះ" },
      ],
      answer: 3,
      right: { en: "Exactly. The rest is decoration.", km: "ពិតណាស់។ អ្វីៗផ្សេងទៀតគ្រាន់តែជាការតុបតែង។" },
      wrong: { en: "That helps. But without you, it's just a place.", km: "ក៏ជួយដែរ។ ប៉ុន្តែបើគ្មាន{you} វាគ្រាន់តែជាកន្លែងមួយ។" },
    },
    {
      id: "why",
      question: { en: "Why did I make this website?", km: "ហេតុអ្វី{me}ធ្វើគេហទំព័រនេះ?" },
      options: [
        { en: "I was bored", km: "{me}អផ្សុក" },
        { en: "To practise typing", km: "ដើម្បីហាត់វាយអក្សរ" },
        { en: "Keep going, you'll see", km: "បន្តទៅមុខទៀត {you}នឹងដឹង" },
        { en: "My cat asked me to", km: "ឆ្មារបស់{me}សុំឱ្យធ្វើ" },
      ],
      answer: 2,
      right: { en: "You're very close to finding out.", km: "{you}ជិតដឹងហើយ។" },
      wrong: { en: "Good guess. The real answer is a few steps away.", km: "ទាយល្អ។ ចម្លើយពិតនៅខាងមុខបន្តិចទៀត។" },
    },
  ],

  reasons,

  // To add a song: put the file in /public/music, then copy one of these lines.
  playlist: [
    { id: "first-light", title: "First Light", artist: "Music box", src: "/music/first-light.m4a" },
    { id: "slow-walk-home", title: "Slow Walk Home", artist: "Music box", src: "/music/slow-walk-home.m4a" },
    { id: "paper-hearts", title: "Paper Hearts", artist: "Music box", src: "/music/paper-hearts.m4a" },
  ],
  // Example: { src: "/music/voice.m4a", title: { en: "A message from me", km: "សារពី{me}" } }
  voiceMessage: null,

  question: {
    text: { en: "Will you go on a date with me?", km: "តើ{you}ចង់ទៅណាត់ជួបជាមួយ{me}ទេ?" },
    yes: [
      { en: "Yes!", km: "ចង់!" },
      { en: "Yes, obviously", km: "ចង់ណាស់!" },
    ],
    no: { en: "Not this time", km: "មិនមែនពេលនេះទេ" },
    // true: the No button vanishes when pressed. false: it works, and she sees the "declined" message.
    noDisappears: true,
    success: { en: "You just made me the happiest person in this city.", km: "{you}ទើបតែធ្វើឱ្យ{me}ក្លាយជាមនុស្សសប្បាយចិត្តបំផុតក្នុងទីក្រុងនេះ។" },
    declined: { en: "Thank you for being honest with me. Nothing changes, and I'm still glad you came here.", km: "អរគុណដែលប្រាប់{me}ត្រង់ៗ។ គ្មានអ្វីប្រែប្រួលទេ ហើយ{me}នៅតែរីករាយដែល{you}បានមកទីនេះ។" },
  },

  dateSuggestions: [
    { id: "monday", label: { en: "Monday", km: "ថ្ងៃចន្ទ" }, weekday: 1, time: "18:30" },
    { id: "tuesday", label: { en: "Tuesday", km: "ថ្ងៃអង្គារ" }, weekday: 2, time: "18:30" },
    { id: "wednesday", label: { en: "Wednesday", km: "ថ្ងៃពុធ" }, weekday: 3, time: "18:30" },
    { id: "thursday", label: { en: "Thursday", km: "ថ្ងៃព្រហស្បតិ៍" }, weekday: 4, time: "18:30" },
    { id: "friday", label: { en: "Friday", km: "ថ្ងៃសុក្រ" }, weekday: 5, time: "18:30" },
    { id: "saturday", label: { en: "Saturday", km: "ថ្ងៃសៅរ៍" }, weekday: 6, time: "17:00" },
    { id: "sunday", label: { en: "Sunday", km: "ថ្ងៃអាទិត្យ" }, weekday: 0, time: "09:30" },
  ],

  activities: [
    {
      id: "coffee", icon: "coffee",
      label: { en: "Coffee date", km: "ផឹកកាហ្វេ" },
      dressCode: { en: "Soft and casual. Something you'd wear on a slow Sunday.", km: "សាមញ្ញ និងស្រួលខ្លួន ដូចថ្ងៃអាទិត្យដ៏ស្ងប់ស្ងាត់។" },
      itinerary: [
        { after: 0, label: { en: "Meet and find the best seat", km: "ជួបគ្នា ហើយរកកន្លែងអង្គុយល្អបំផុត" } },
        { after: 15, label: { en: "Coffee, and one cake to share", km: "កាហ្វេ និងនំមួយចែកគ្នា" } },
        { after: 75, label: { en: "A short walk, if we're still talking", km: "ដើរលេងបន្តិច បើយើងនៅមានរឿងនិយាយ" } },
      ],
    },
    {
      id: "dinner", icon: "dinner",
      label: { en: "Dinner date", km: "អាហារពេលល្ងាច" },
      dressCode: { en: "A little dressed up. Wear what makes you feel lovely.", km: "ស្អាតបន្តិច។ ស្លៀកអ្វីដែលធ្វើឱ្យ{you}មានទំនុកចិត្ត។" },
      itinerary: [
        { after: 0, label: { en: "Meet at the restaurant", km: "ជួបគ្នានៅភោជនីយដ្ឋាន" } },
        { after: 15, label: { en: "Dinner, no hurry", km: "អាហារពេលល្ងាច ដោយមិនប្រញាប់" } },
        { after: 90, label: { en: "Dessert somewhere else", km: "បង្អែមនៅកន្លែងផ្សេង" } },
        { after: 135, label: { en: "Get you home safely", km: "ជូន{you}ទៅផ្ទះដោយសុវត្ថិភាព" } },
      ],
    },
    {
      id: "movie", icon: "movie",
      label: { en: "Movie date", km: "មើលកុន" },
      dressCode: { en: "Comfortable, with a jacket. Cinemas are cold.", km: "ស្រួលខ្លួន និងយកអាវក្រៅមក។ រោងកុនត្រជាក់។" },
      itinerary: [
        { after: 0, label: { en: "Meet, you choose the film", km: "ជួបគ្នា ហើយ{you}រើសរឿង" } },
        { after: 20, label: { en: "Popcorn, sweet or salty", km: "ពោតលីង ផ្អែម ឬប្រៃ" } },
        { after: 30, label: { en: "The film", km: "មើលកុន" } },
        { after: 160, label: { en: "Something to eat and our reviews", km: "ញ៉ាំអ្វីបន្តិច ហើយនិយាយពីរឿង" } },
      ],
    },
    {
      id: "picnic", icon: "picnic",
      label: { en: "Sunset picnic", km: "ពិកនិកពេលថ្ងៃលិច" },
      dressCode: { en: "Light and flowy, with shoes for grass.", km: "សម្លៀកបំពាក់ស្រាលៗ និងស្បែកជើងសម្រាប់ដើរលើស្មៅ។" },
      itinerary: [
        { after: 0, label: { en: "Meet, I carry the basket", km: "ជួបគ្នា {me}យួរកន្ត្រក" } },
        { after: 20, label: { en: "Blanket, snacks, fruit", km: "កម្រាល នំចំណី និងផ្លែឈើ" } },
        { after: 60, label: { en: "Watch the sun go down", km: "មើលថ្ងៃលិច" } },
        { after: 100, label: { en: "Get you home safely", km: "ជូន{you}ទៅផ្ទះដោយសុវត្ថិភាព" } },
      ],
    },
    {
      id: "walk", icon: "walk",
      label: { en: "Walking together", km: "ដើរលេងជាមួយគ្នា" },
      dressCode: { en: "Your favourite sneakers and nothing fussy.", km: "ស្បែកជើងប៉ាតាដែល{you}ចូលចិត្ត និងស្លៀកពាក់សាមញ្ញ។" },
      itinerary: [
        { after: 0, label: { en: "Meet and pick a direction", km: "ជួបគ្នា ហើយរើសទិស" } },
        { after: 30, label: { en: "Stop for something cold", km: "ឈប់ញ៉ាំអ្វីត្រជាក់ៗ" } },
        { after: 60, label: { en: "Take one good photo together", km: "ថតរូបស្អាតមួយជាមួយគ្នា" } },
      ],
    },
  ],
  customActivity: {
    dressCode: { en: "Whatever feels most like you.", km: "ស្លៀកអ្វីដែលជាខ្លួន{you}បំផុត។" },
    itinerary: [
      { after: 0, label: { en: "Meet", km: "ជួបគ្នា" } },
      { after: 15, label: { en: "Your idea, together", km: "គំនិតរបស់{you} ជាមួយគ្នា" } },
      { after: 120, label: { en: "Get you home safely", km: "ជូន{you}ទៅផ្ទះដោយសុវត្ថិភាព" } },
    ],
  },

  locations: [
    { id: "cafe", label: { en: "A quiet café", km: "ហាងកាហ្វេស្ងាត់ៗ" } },
    { id: "riverside", label: { en: "By the river", km: "មាត់ទន្លេ" } },
    { id: "rooftop", label: { en: "A rooftop", km: "លើដំបូលអគារ" } },
    { id: "surprise", label: { en: "Surprise me", km: "ធ្វើឱ្យ{you}ភ្ញាក់ផ្អើល" } },
  ],

  secrets: {
    gift: { en: "Inside: one afternoon where my phone stays in my pocket and all my attention is on you.", km: "នៅខាងក្នុង៖ រសៀលមួយដែល{me}ទុកទូរស័ព្ទក្នុងហោប៉ៅ ហើយយកចិត្តទុកដាក់តែលើ{you}។" },
    scratch: { en: "I was nervous for days before sending you this.", km: "{me}ភ័យជាច្រើនថ្ងៃ មុនពេលផ្ញើរបស់នេះទៅ{you}។" },
    bouquet: { en: "These will never wilt. The real ones come with me.", km: "ផ្កាទាំងនេះមិនចេះស្រពោនទេ។ ផ្កាពិតៗ {me}នឹងយកមកជាមួយ។" },
    fortunes: [
      { en: "Someone is thinking about you right now. It's me.", km: "មានគេកំពុងនឹក{you}ឥឡូវនេះ។ គឺ{me}។" },
      { en: "A good dessert is in your near future.", km: "បង្អែមឆ្ងាញ់មួយកំពុងរង់ចាំ{you}ឆាប់ៗនេះ។" },
      { en: "You will soon laugh at a very bad joke.", km: "{you}នឹងសើចនឹងរឿងកំប្លែងមិនសូវកំប្លែងមួយ។" },
      { en: "The next song you hear will sound better with company.", km: "បទចម្រៀងបន្ទាប់នឹងពីរោះជាងមុន ពេលស្ដាប់ជាមួយគ្នា។" },
      { en: "A sunset is saving you a seat.", km: "ថ្ងៃលិចកំពុងទុកកន្លែងអង្គុយឱ្យ{you}។" },
      { en: "Your smile will fix somebody's whole week.", km: "ស្នាមញញឹមរបស់{you}នឹងធ្វើឱ្យសប្ដាហ៍របស់នរណាម្នាក់ល្អឡើង។" },
      { en: "Say what you feel. It will be heard kindly.", km: "និយាយអ្វីដែល{you}មានអារម្មណ៍។ មានគេស្ដាប់ដោយក្ដីស្រលាញ់។" },
      { en: "Good things are walking toward you, a little shyly.", km: "រឿងល្អៗកំពុងដើរមករក{you} ដោយអៀនបន្តិច។" },
    ],
    hiddenHearts: [
      { en: "You found one! I look for you in every crowd, too.", km: "រកឃើញមួយហើយ! {me}ក៏រក{you}ក្នុងហ្វូងមនុស្សដែរ។" },
      { en: "I reread your messages more than I'd admit.", km: "{me}អានសាររបស់{you}ឡើងវិញច្រើនដង។" },
      { en: "Your laugh is my favourite sound.", km: "សំណើចរបស់{you}ជាសំឡេងដែល{me}ចូលចិត្តបំផុត។" },
      { en: "I like who I am around you.", km: "{me}ចូលចិត្តខ្លួនឯង ពេលនៅក្បែរ{you}។" },
      { en: "This was the last one. You're very good at finding hearts.", km: "នេះជាបេះដូងចុងក្រោយ។ {you}ពូកែរកបេះដូងណាស់។" },
    ],
  },

  bouquetFlowers: [
    { kind: "peony", name: { en: "Peony", km: "ផ្កាភីអូនី" }, meaning: { en: "for your warmth", km: "សម្រាប់ភាពកក់ក្ដៅរបស់{you}" } },
    { kind: "tulip", name: { en: "Tulip", km: "ផ្កាទូលីប" }, meaning: { en: "for the courage to ask", km: "សម្រាប់ភាពក្លាហានក្នុងការសួរ" } },
    { kind: "daisy", name: { en: "Daisy", km: "ផ្កាដេស៊ី" }, meaning: { en: "for your laugh", km: "សម្រាប់សំណើចរបស់{you}" } },
    { kind: "lavender", name: { en: "Lavender", km: "ផ្កាឡាវេនឌ័រ" }, meaning: { en: "for calm days together", km: "សម្រាប់ថ្ងៃស្ងប់ស្ងាត់ជាមួយគ្នា" } },
  ],

  coupons: [
    { id: "dessert", title: { en: "One dessert, my treat", km: "បង្អែមមួយ {me}ចេញលុយ" }, detail: { en: "You choose. I get one bite.", km: "{you}រើស។ {me}សុំមួយម៉ាត់។" } },
    { id: "ride", title: { en: "One ride home", km: "ជូនទៅផ្ទះម្ដង" }, detail: { en: "Any day, any weather.", km: "ថ្ងៃណាក៏បាន ទោះភ្លៀងឬរាំង។" } },
    { id: "listen", title: { en: "One long talk", km: "ស្ដាប់{you}និយាយ" }, detail: { en: "I listen. No advice unless you ask.", km: "{me}ស្ដាប់។ មិនផ្ដល់យោបល់ទេ លុះត្រាតែ{you}សុំ។" } },
    { id: "choice", title: { en: "You pick the film", km: "{you}រើសរឿងកុន" }, detail: { en: "Even the sad one. Even the third sequel.", km: "ទោះរឿងកំសត់ ឬវគ្គទីបីក៏ដោយ។" } },
  ],

  final: {
    message: [
      { en: "Thank you for being part of my little world.", km: "អរគុណដែលបានក្លាយជាផ្នែកមួយនៃពិភពតូចរបស់{me}។" },
      { en: "I hope we create beautiful memories together.", km: "{me}សង្ឃឹមថាយើងនឹងបង្កើតអនុស្សាវរីយ៍ដ៏ស្រស់ស្អាតជាមួយគ្នា។" },
    ],
    signOff: { en: "With love,", km: "ដោយក្ដីស្រលាញ់," },
  },
  countdownDate: null,
};
