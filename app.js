(() => {
  'use strict';

  const CONFIG = {
    waPhone: '201212279357',
    shippingFee: 100,
    freeShippingThreshold: 1500,
    storageCartKey: 'kutilaCart',
    storageWishKey: 'kutilaWishlist',
    storageCustomerKey: 'kutilaCustomer',
    storageLastOrderKey: 'kutilaLastOrder'
  };

  const CAL_JAN14_ICON = '<span class="cal-jan14" aria-hidden="true"><span>يناير</span><b>14</b></span>';

  const QUICK_GROUPS = {
    face: {
      label: 'العناية بالوجه والبشرة',
      sections: ['cleansers', 'serums', 'skincreams', 'sunscreen', 'masks']
    },
    hair: {
      label: 'العناية بالشعر',
      sections: ['hairoils', 'hairserums', 'hairmasks', 'shampoos', 'tonics', 'hairdyes', 'hairstyling']
    },
    body: {
      label: 'منتجات الجسم',
      sections: ['bodycreams', 'bodyoils', 'bodyscrubs', 'deodorant', 'shaving']
    },
    foot: {
      label: 'منتجات القدم واليدين',
      sections: ['footcreams', 'footmasks', 'foottools', 'handcreams']
    },
    cosmetic: {
      label: 'المنتجات التجميلية',
      sections: ['makeup', 'perfumes', 'hairstyling']
    },
    nutrition: {
      label: 'الغذائية والفيتامينات',
      sections: ['supplements', 'beverages']
    }
  };

  const CONCERN_RULES = {
    acne: {
      label: 'حبوب وبثور',
      sections: ['cleansers', 'serums', 'skincreams', 'masks', 'tonics'],
      keywords: ['acne', 'salicylic', 'tea tree', 'centella', 'cica', 'sebum', 'panthenol', 'charcoal', 'zinc', 'zink', 'حبوب', 'بثور', 'مسام', 'سنتيلا', 'فحم', 'بانثينول', 'زنك', 'احمرار', 'متهيج', 'دهني', 'مهدئ', 'شوائب']
    },
    darkface: {
      label: 'تصبغات وإشراقة للوجه',
      sections: ['cleansers', 'serums', 'skincreams', 'masks', 'sunscreen'],
      keywords: ['vitamin c', 'vita c', 'niacinamide', 'txa', 'glutathione', 'bright', 'glow', 'radiat', 'lemon', 'calamansi', 'tone-up', 'فيتامين سي', 'نياسيناميد', 'جلوتاثيون', 'تفتيح', 'اشراق', 'نضاره', 'تصبغات', 'بقع', 'توحيد']
    },
    darkbody: {
      label: 'تفتيح وتصبغات الجسم',
      sections: ['bodycreams', 'bodyoils', 'bodyscrubs'],
      keywords: []
    },
    dryface: {
      label: 'جفاف وترطيب الوجه',
      sections: ['cleansers', 'serums', 'skincreams', 'masks', 'sunscreen'],
      keywords: ['hyaluronic', 'ceramide', 'moistur', 'hydra', 'panthenol', 'collagen', 'milk', 'snail', 'relief', 'aloe', 'aquaxyl', 'هيالورونيك', 'سيراميد', 'بانثينول', 'كولاجين', 'ترطيب', 'مرطب', 'جفاف', 'حلزون', 'صبار', 'ناعم']
    },
    drybody: {
      label: 'جفاف وترطيب الجسم',
      sections: ['bodycreams', 'bodyoils', 'handcreams', 'footcreams'],
      keywords: []
    },
    dryhair: {
      label: 'جفاف وهيشان الشعر',
      sections: ['hairoils', 'hairserums', 'hairmasks', 'shampoos', 'hairstyling'],
      keywords: ['mask', 'argan', 'keratin', 'oil', 'repair', 'hydra', 'frizz', 'leave-in', 'spulung', 'conditioner', 'aloe', 'coconut', 'wax', 'sleek', 'ماسك', 'ارجان', 'كيراتين', 'زيت', 'بلسم', 'ترطيب', 'جاف', 'هيشان', 'بيبي هير', 'تلف', 'جوز هند', 'صبار']
    },
    hair: {
      label: 'كل منتجات الشعر',
      sections: ['hairoils', 'hairserums', 'hairmasks', 'shampoos', 'tonics', 'hairdyes', 'hairstyling'],
      keywords: []
    }
  };

  const INGREDIENT_GLOSSARY = [
    {
      id: 'niacinamide',
      nameAr: 'النياسيناميد',
      nameEn: 'Niacinamide (Vitamin B3)',
      emoji: '✨',
      searchTerm: 'نياسيناميد',
      keywords: ['niacinamide', 'نياسيناميد'],
      whatItDoes: 'ينظم إفراز الدهون، يقلل مظهر المسام الواسعة، يوحّد لون البشرة ويقوّي حاجز الجلد.',
      suitableFor: 'كل أنواع البشرة، خصوصاً الدهنية والمختلطة والمعرّضة للحبوب أو التصبغات.',
      whenToUse: 'صباحاً ومساءً بعد الغسول وقبل المرطب، ويتوافق مع أغلب المكوّنات.',
      warning: 'آمن ولطيف جداً، لكن مع التراكيز العالية ابدئي بمرة يومياً لو بشرتك حساسة.'
    },
    {
      id: 'vitc',
      nameAr: 'فيتامين سي',
      nameEn: 'Vitamin C',
      emoji: '🍊',
      searchTerm: 'فيتامين سي',
      keywords: ['vitamin c', 'vita c', 'فيتامين سي', 'كالامانسي', 'calamansi', 'lemon'],
      whatItDoes: 'مضاد أكسدة قوي يفتّح التصبغات وآثار الحبوب ويدي نضارة وإشراقة واضحة للبشرة الباهتة.',
      suitableFor: 'البشرة الباهتة والتي تعاني من تصبغات أو تفاوت لون.',
      whenToUse: 'يفضّل صباحاً قبل واقي الشمس لتعزيز الحماية والإشراقة، أو مساءً منفصل عن الريتينال.',
      warning: 'متجمعهوش في نفس الوقت مع الريتينول/الريتينال، واستخدمي واقي شمس يومياً الصبح.'
    },
    {
      id: 'retinol',
      nameAr: 'الريتينول والريتينال',
      nameEn: 'Retinol & Retinal',
      emoji: '🌙',
      searchTerm: 'ريتينول',
      keywords: ['retinal', 'retinol', 'ريتينال', 'ريتينول'],
      whatItDoes: 'يسرّع تجديد خلايا البشرة، يقلل الخطوط الرفيعة والتجاعيد، ينعّم الملمس ويضيّق المسام.',
      suitableFor: 'لمن يبحثون عن تجديد البشرة ومكافحة علامات السن وتنعيم المسام.',
      whenToUse: 'مساءً فقط على بشرة جافة تماماً مع مرطب مهدئ، وبالتدريج حسب خطة 14/28 يوم.',
      warning: 'إلزامي واقي شمس الصبح. تجنّبي دمجه مع مقشّرات قوية أو سبيكيول في نفس الليلة، ويُمنع للحوامل.'
    },
    {
      id: 'centella',
      nameAr: 'السنتيلا (سيكا)',
      nameEn: 'Centella Asiatica (Cica)',
      emoji: '🌿',
      searchTerm: 'سنتيلا',
      keywords: ['centella', 'cica', 'سنتيلا', 'سيكا'],
      whatItDoes: 'يهدّئ الاحمرار والالتهاب بسرعة، يدعم التئام البشرة ويقوّي الحاجز الواقي بدون ثقل.',
      suitableFor: 'البشرة الحساسة، المتهيجة، الدهنية والمعرّضة للحبوب.',
      whenToUse: 'صباحاً ومساءً يومياً، وممتاز بعد المواد الفعالة القوية زي الريتينال.',
      warning: 'مكوّن لطيف وآمن جداً للاستخدام اليومي مع أي روتين.'
    },
    {
      id: 'hyaluronic',
      nameAr: 'حمض الهيالورونيك',
      nameEn: 'Hyaluronic Acid',
      emoji: '💧',
      searchTerm: 'هيالورونيك',
      keywords: ['hyaluronic', 'hyaluron', 'هيالورونيك'],
      whatItDoes: 'يجذب الرطوبة لداخل البشرة ويحفظها، فيمنح امتلاء ونعومة ويقلل مظهر خطوط الجفاف.',
      suitableFor: 'جميع أنواع البشرة خاصة الجافة والمختلطة واللي بتحس بشد بعد الغسيل.',
      whenToUse: 'صباحاً ومساءً على بشرة رطبة قليلاً، ويُقفل فوقه بكريم مرطب.',
      warning: 'حطيه دايماً على بشرة مندّاة وبعده مرطب عشان يحبس الرطوبة صح.'
    },
    {
      id: 'panthenol',
      nameAr: 'البانثينول (B5)',
      nameEn: 'Panthenol / Dexpanthenol',
      emoji: '🛡️',
      searchTerm: 'بانثينول',
      keywords: ['panthenol', 'dexpanthenol', 'provitamin b5', 'b5', 'بانثينول'],
      whatItDoes: 'يرطّب بعمق، يرمّم حاجز الجلد المتضرر ويهدّئ الجفاف والتشقق والتهيج.',
      suitableFor: 'البشرة الجافة، الحساسة، المتهيجة، واليدين والقدمين، وكمان للشعر الجاف.',
      whenToUse: 'صباحاً ومساءً أو عند اللزوم على أي منطقة جافة أو متهيجة.',
      warning: 'من ألطف المكوّنات وأكترها أماناً ومناسب لروتين الترميم اليومي.'
    },
    {
      id: 'ceramide',
      nameAr: 'السيراميد',
      nameEn: 'Ceramide',
      emoji: '🧱',
      searchTerm: 'سيراميد',
      keywords: ['ceramide', 'سيراميد'],
      whatItDoes: 'يبني ويقوّي "الأسمنت الطبيعي" لحاجز البشرة لمنع فقدان الرطوبة وحمايتها من الجفاف.',
      suitableFor: 'البشرة الجافة، الحساسة، أو المجهدة من التقشير والمواد الفعالة.',
      whenToUse: 'صباحاً ومساءً كخطوة ترطيب أساسية.',
      warning: 'آمن تماماً وبيتعزّز تأثيره لما يتجمع مع البانثينول أو الهيالورونيك.'
    },
    {
      id: 'urea',
      nameAr: 'اليوريا',
      nameEn: 'Urea',
      emoji: '🦶',
      searchTerm: 'يوريا',
      keywords: ['urea', 'يوريا'],
      whatItDoes: 'يرطّب الجلد الخشن والمتشقق بعمق ويساعد بلطف على تنعيم الجلد السميك خصوصاً في القدمين والركب.',
      suitableFor: 'تشققات الكعبين، خشونة اليدين والأكواع والركب، وجفاف الجسم الشديد.',
      whenToUse: 'يومياً مساءً، ويفضل للقدم مع شراب قطني لنتيجة أسرع.',
      warning: 'تجنّبي وضعه على جروح مفتوحة لأنه قد يسبب لسعة خفيفة مؤقتة.'
    },
    {
      id: 'collagen',
      nameAr: 'الكولاجين',
      nameEn: 'Collagen',
      emoji: '💎',
      searchTerm: 'كولاجين',
      keywords: ['collagen', 'كولاجين'],
      whatItDoes: 'يعزّز مرونة البشرة ويمنحها نعومة وامتلاء ومظهر مشدود ولامع (Glow).',
      suitableFor: 'البشرة الجافة أو التي بدأت تظهر بها خطوط رفيعة أو فقدان مرونة.',
      whenToUse: 'صباحاً ومساءً، وفي الماسكات الليلية 1–2 مرة أسبوعياً.',
      warning: 'مناسب للاستخدام المنتظم وبيتناسق ممتاز مع الهيالورونيك والسيراميد.'
    },
    {
      id: 'zinc',
      nameAr: 'الزنك',
      nameEn: 'Zinc Oxide / Zinc PCA',
      emoji: '🤍',
      searchTerm: 'زنك',
      keywords: ['zink', 'zinc', 'زنك'],
      whatItDoes: 'يهدّئ الاحمرار والحبوب الملتهبة، يحمي الجلد المتهيج ويساعد في تجفيف البثور والتئام الجلد.',
      suitableFor: 'البشرة المتهيجة، الحبوب الموضعية، التسلخات والاحمرار (وللأطفال في كريمات الزنك).',
      whenToUse: 'موضعياً على أماكن الاحمرار أو الحبوب بعد التنظيف، صباحاً أو مساءً.',
      warning: 'طبقة خفيفة كافية جداً، وتجنبي وضعه حول العين مباشرة.'
    },
    {
      id: 'teatree',
      nameAr: 'شجرة الشاي',
      nameEn: 'Tea Tree',
      emoji: '🍃',
      searchTerm: 'شجرة الشاي',
      keywords: ['tea tree', 'شجره الشاي', 'شجرة الشاي'],
      whatItDoes: 'ينقّي المسام، يقاوم البكتيريا المسببة للحبوب ويقلل الدهون الزائدة واللمعان.',
      suitableFor: 'البشرة الدهنية والمختلطة والمعرّضة للحبوب والرؤوس السوداء.',
      whenToUse: 'مرة يومياً أو حسب الحاجة بعد الغسول، ويتبعه مرطب خفيف.',
      warning: 'تجنّبي المبالغة فيه لو بشرتك جافة أو حساسة، ومتدمجيهوش مع ريتينول في نفس الليلة.'
    },
    {
      id: 'q10',
      nameAr: 'كيو 10 (Q10)',
      nameEn: 'Coenzyme Q10',
      emoji: '⚡',
      searchTerm: 'q10',
      keywords: ['q10', 'كيو10', 'كيو 10'],
      whatItDoes: 'يمد البشرة بالطاقة ومضادات الأكسدة لمحاربة الخطوط الدقيقة ومنحها مظهر حيوي مشدود.',
      suitableFor: 'كل أنواع البشرة خصوصاً من عمر 25–30 فما فوق.',
      whenToUse: 'صباحاً ومساءً قبل المرطب، وكثير من سيرمات Q10 ممتازة كبرايمر قبل الميك أب.',
      warning: 'لطيف جداً ومناسب حتى للبشرة اللي مش بتتحمل الريتينول القوي.'
    },
    {
      id: 'keratin',
      nameAr: 'الكيراتين',
      nameEn: 'Keratin',
      emoji: '✨',
      searchTerm: 'كيراتين',
      keywords: ['keratin', 'كيراتين', 'كرياتين'],
      whatItDoes: 'يرمّم ألياف الشعر التالفة من الحرارة والصبغات ويقلل الهيشان والتقصف ويدي لمعان حريري.',
      suitableFor: 'الشعر الجاف، الهايش، المتقصف، أو المعالج حرارياً والمصبوغ.',
      whenToUse: 'بعد الغسيل على شعر رطب أو جاف على الأطراف (بدون ملامسة فروة الرأس).',
      warning: 'استخدمي كمية قليلة (قطرات) حتى لا يثقل الشعر الرفيع.'
    },
    {
      id: 'caffeine',
      nameAr: 'الكافيين و AnaGain',
      nameEn: 'Caffeine & Scalp Actives',
      emoji: '🌱',
      searchTerm: 'كافيين',
      keywords: ['coffein', 'caffeine', 'anagain', 'كافيين'],
      whatItDoes: 'ينشّط الدورة الدموية في فروة الرأس ويقوّي جذور الشعر للحد من التساقط ودعم الكثافة.',
      suitableFor: 'الشعر الخفيف والضعيف ومن يعانون من تساقط الشعر.',
      whenToUse: 'مرة إلى مرتين يومياً على فروة الرأس مع تدليك لطيف بدون شطف.',
      warning: 'الاستمرارية لمدة 6–8 أسابيع أساسية لملاحظة فرق حقيقي في الكثافة.'
    },
    {
      id: 'argan',
      nameAr: 'زيت الأرجان',
      nameEn: 'Argan Oil',
      emoji: '💛',
      searchTerm: 'أرجان',
      keywords: ['argan', 'ارجان', 'أرجان', 'ارغان'],
      whatItDoes: 'يغذّي الشعر والبشرة بأحماض دهنية وفيتامين E، فينعّم الهيشان ويمنح لمعان طبيعي بدون تلزيق.',
      suitableFor: 'الشعر الجاف والمجهد، والبشرة والجسم الجافين.',
      whenToUse: 'على أطراف الشعر الرطب بعد الاستحمام أو قبل التصفيف، وعلى الجسم بعد الشاور.',
      warning: 'للشعر الرفيع اكتفي بنقطتين على الأطراف فقط.'
    },
    {
      id: 'txa',
      nameAr: 'ترانيكساميك وجلوتاثيون',
      nameEn: 'TXA & Glutathione',
      emoji: '🌸',
      searchTerm: 'تصبغات',
      keywords: ['txa', 'tranexamic', 'glutathione', 'ترانيكساميك', 'جلوتاثيون'],
      whatItDoes: 'يستهدف البقع الداكنة والكلف وآثار الحبوب بفاعلية لتوحيد لون البشرة وإعطائها صفاءً.',
      suitableFor: 'من يعانون من بقع داكنة، آثار حبوب، أو اسمرار غير متجانس.',
      whenToUse: 'مساءً أو صباحاً ومساءً حسب تركيز المنتج مع مرطب خفيف.',
      warning: 'واقي الشمس اليومي ضروري جداً وإلا التصبغات هترجع مع التعرض للشمس.'
    },
    {
      id: 'avocado_shea',
      nameAr: 'زيت الأفوكادو وزبدة الشيا',
      nameEn: 'Avocado Oil & Shea Butter',
      emoji: '🥑',
      searchTerm: 'افوكادو',
      keywords: ['avocado', 'shea', 'sheabutter', 'افوكادو', 'أفوكادو', 'زبدة الشيا', 'زبده الشيا'],
      whatItDoes: 'يرمّم الشعر الجاف والمتقصف ويغذّي البشرة بأحماض دهنية طبيعية وفيتامين E، فينعّم الخشونة والهيشان ويعطي لمعاناً صحياً.',
      suitableFor: 'الشعر الجاف والتالف والهايش، والبشرة الجافة أو الحساسة التي تحتاج تغذية طبيعية بدون سيليكون.',
      whenToUse: 'للشعر: نقطتين على الأطراف بعد الغسيل أو قبل التصفيف؛ للبشرة: يومياً عند التنظيف أو الترطيب.',
      warning: 'للشعر الرفيع أو الدهني اكتفي بكمية قليلة جداً على الأطراف فقط بعيداً عن الجذور.'
    }
  ];

  const STARTER_PLANS = {
    retinol: {
      title: 'خطة بداية الريتينول والريتينال',
      subtitle: 'بناء تحمّل البشرة تدريجياً من غير تقشير مزعج أو احمرار.',
      rule: 'القاعدة الذهبية: كمية بحجم حبة البسلة على بشرة جافة تماماً مساءً + مرطب مهدئ + واقي شمس إلزامي كل صباح.',
      days14: [
        { badge: 'الأيام 1–4', text: 'استخدميه مرة واحدة فقط مساءً بطريقة الساندوتش (مرطب خفيف ← ريتينال ← مرطب).' },
        { badge: 'الأيام 5–9', text: 'أيام راحة بمرطب مهدئ فقط (بانثينول أو سنتيلا) مع واقي شمس كل صباح.' },
        { badge: 'الأيام 10–14', text: 'ارفعيه لمرتين في الأسبوع (مثلاً السبت والثلاثاء مساءً) لو مفيش شد أو احمرار.' }
      ],
      days28: [
        { badge: 'الأسبوع 1', text: 'مرة واحدة أسبوعياً مساءً على بشرة جافة + طبقة مرطب مهدئ بعدها.' },
        { badge: 'الأسبوع 2', text: 'مرتين أسبوعياً بفاصل 3 أيام (مثلاً السبت والثلاثاء) مع إيقاف أي مقشّر تاني.' },
        { badge: 'الأسبوع 3', text: '3 مرات أسبوعياً مساءً لو بشرتك مرتاحة ومفيش تقشير ملحوظ.' },
        { badge: 'الأسبوع 4', text: 'يوم بعد يوم مساءً (3–4 مرات أسبوعياً) مع التزام يومي بواقي الشمس الصبح.' }
      ]
    },
    spicule: {
      title: 'خطة بداية السبيكيول (Spicule / PDRN)',
      subtitle: 'تعود تدريجي على الإحساس بالوخز الخفيف لتجديد البشرة بأمان.',
      rule: 'القاعدة الذهبية: الإحساس بوخز خفيف طبيعي؛ اضغطي برفق بدون فرك، وكمّلي بمرطب ترميم بدون ريتينول أو مقشّرات في نفس الليلة.',
      days14: [
        { badge: 'الأيام 1–5', text: 'مرة واحدة مساءً بطبطبة خفيفة + كريم مهدئ لحاجز البشرة بعدها.' },
        { badge: 'الأيام 6–10', text: 'ترطيب وتهدئة فقط + واقي شمس يومياً صباحاً.' },
        { badge: 'الأيام 11–14', text: 'الجرعة الثانية مساءً مع مراقبة راحة البشرة في صباح اليوم التالي.' }
      ],
      days28: [
        { badge: 'الأسبوع 1', text: 'مرة واحدة أسبوعياً مساءً بطبطبة لطيفة متبوعة بكريم بانثينول أو سنتيلا.' },
        { badge: 'الأسبوع 2', text: 'مرتين أسبوعياً بفاصل 3 أيام، مع تجنّب أي مقشّر أو شفرات وجه في نفس الفترة.' },
        { badge: 'الأسبوع 3', text: 'مرتين إلى 3 مرات أسبوعياً حسب راحة بشرتك مع ترطيب عميق.' },
        { badge: 'الأسبوع 4', text: 'تثبيت الاستخدام 2–3 مرات أسبوعياً مساءً والاستمتاع بشد ونعومة الملمس.' }
      ]
    },
    exfoliant: {
      title: 'خطة بداية المقشّرات وشجرة الشاي والديرمابلانينج',
      subtitle: 'تنقية المسام وتجديد السطح بدون إضعاف حاجز البشرة.',
      rule: 'القاعدة الذهبية: التقشير الزيادة بيضر أكتر ما بيفيد؛ التزمي بالترطيب وواقي الشمس وتجنّبي الجمع مع الريتينال نفس الليلة.',
      days14: [
        { badge: 'الأيام 1–5', text: 'استخدميه مرة واحدة فقط مساءً وراقبي استجابة البشرة خلال 48 ساعة.' },
        { badge: 'الأيام 6–10', text: 'ركّزي على غسول لطيف ومرطب مهدئ وواقي شمس الصبح.' },
        { badge: 'الأيام 11–14', text: 'الاستخدام الثاني مساءً (أو للوجه الحساس يظل مرة أسبوعياً فقط).' }
      ],
      days28: [
        { badge: 'الأسبوع 1', text: 'مرة واحدة أسبوعياً فقط للتأكد من عدم حدوث تحسس أو جفاف.' },
        { badge: 'الأسبوع 2', text: 'مرتين أسبوعياً لتونر شجرة الشاي/الماسكات (ومرة كل أسبوعين للديرمابلانينج).' },
        { badge: 'الأسبوع 3', text: 'الحفاظ على التوازن مع مرطب حاجز البشرة في الليالي الفاصلة.' },
        { badge: 'الأسبوع 4', text: 'تثبيت الروتين المنتظم (2–3 مرات للتونر، 1–2 مرة للماسك/المقشّر) + واقي شمس.' }
      ]
    },
    vitc: {
      title: 'خطة بداية فيتامين سي وTXA للتفتيح',
      subtitle: 'إشراقة وتوحيد لون تدريجي بدون لسعة للبشرة الحساسة.',
      rule: 'القاعدة الذهبية: استخدميه صباحاً قبل واقي الشمس لتعزيز التفتيح والحماية، وافصليه عن الريتينال.',
      days14: [
        { badge: 'الأيام 1–5', text: 'يوم بعد يوم صباحاً على بشرة نظيفة وجافة ثم مرطب وواقي شمس.' },
        { badge: 'الأيام 6–10', text: 'لاحظي إن مفيش لسعة مستمرة؛ لو بشرتك حساسة خليه كل يومين.' },
        { badge: 'الأيام 11–14', text: 'انتقلي للاستخدام اليومي صباحاً قبل واقي الشمس.' }
      ],
      days28: [
        { badge: 'الأسبوع 1', text: '3 مرات أسبوعياً صباحاً بكمية قليلة + مرطب + واقي شمس.' },
        { badge: 'الأسبوع 2', text: 'يوم بعد يوم صباحاً لتعزيز الإشراقة وتقليل البهتان.' },
        { badge: 'الأسبوع 3', text: 'يومياً صباحاً مع الاستمرار في ترطيب مسائي داعم للحاجز.' },
        { badge: 'الأسبوع 4', text: 'روتين تفتيح ثابت يومياً صباحاً، وبداية ملاحظة تجانس ونضارة واضحة.' }
      ]
    }
  };

  const CONSULT_OPTIONS = {
    'البشرة': {
      types: ['دهنية', 'جافة', 'مختلطة', 'حساسة', 'عادية'],
      concerns: ['حبوب وبثور', 'تصبغات وإشراقة', 'جفاف وتقشير', 'خطوط وتجاعيد', 'مسام واسعة']
    },
    'الشعر': {
      types: ['جاف وهايش', 'دهني', 'مختلط', 'تالف ومصبوغ', 'كيرلي / مموج'],
      concerns: ['تساقط وفراغات', 'جفاف وهيشان', 'قشرة وفروة الرأس', 'تقصف وتلف', 'تحديد الكيرلي']
    },
    'الجسم والقدمين': {
      types: ['عادي', 'جاف وخشونة', 'حساس'],
      concerns: ['تفتيح وتوحيد لون', 'جفاف وتشققات الكعبين', 'تقشير ونعومة', 'عناية بعد الحلاقة']
    },
    'التجميلية': {
      types: ['استخدام يومي خفيف', 'مناسبات وسهرات', 'هدية لطيفة'],
      concerns: ['ميك أب عيون وحواجب', 'تنت وخدود وشفايف', 'تغطية خفيفة / BB', 'عطور ومعطر شعر', 'تصفيف وتثبيت الشعر']
    },
    'الغذائية والفيتامينات': {
      types: ['دعم يومي', 'دايت بدون سكر', 'مجهود وإرهاق'],
      concerns: ['تقوية المناعة', 'طاقة وتقليل الإرهاق', 'عظام وعضلات', 'بديل سكر ومشروبات']
    }
  };

  const state = {
    products: [],
    productMap: new Map(),
    sections: [],
    sectionMap: new Map(),
    cart: loadJson(CONFIG.storageCartKey, {}),
    wishlist: new Set(loadJson(CONFIG.storageWishKey, [])),
    compare: [],
    lastOrder: loadJson(CONFIG.storageLastOrderKey, null),
    filters: {
      section: 'all',
      quickGroup: '',
      concern: '',
      maxPrice: 99999,
      sort: 'default',
      query: '',
      wishlistOnly: false
    },
    quiz: {
      skinType: 'مختلطة',
      skinConcern: 'dry',
      skinBudget: 1500,
      skinSwaps: {},
      hairConcern: 'dry',
      hairBudget: 1200,
      hairSwaps: {}
    },
    cosmeticHub: {
      filter: 'all',
      sort: 'default',
      query: ''
    },
    nutritionHub: {
      filter: 'all'
    },
    planDays: 28,
    planType: 'retinol',
    consult: {
      area: 'البشرة',
      type: 'مختلطة',
      concern: 'حبوب وبثور',
      budget: 'لحد 1000 ج.م',
      note: ''
    },
    activeModal: null,
    toastTimer: null,
    menuHintTimer: null,
    menuHintScheduleTimer: null
  };

  const dom = {};

  function loadJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch {
      return fallback;
    }
  }

  function saveJson(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }

  function escapeHtml(value) {
    return String(value ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  const SYN={'ارغان':'argan أرجان','ارجان':'argan أرجان','أرغان':'argan','سنتيلا':'centella','فيتامين سي':'vitamin c','نياسيناميد':'niacinamide','هيالورونيك':'hyaluronic','سيراميد':'ceramide','ريتينول':'retinol','كولاجين':'collagen','شامبو':'shampoo','بلسم':'conditioner','سيروم':'serum','كريم':'cream','غسول':'cleanser','صابون':'soap','صابونه':'soap','صن بلوك':'sunscreen','صن سكرين':'sunscreen','واقي شمس':'sunscreen','واقي':'sunscreen','spf':'sunscreen','تون اب':'tone-up tone up','توحيد':'tone-up glow bright','اكواكسيل':'aquaxyl','فارم ستاي':'farmstay farm stay','فاونديشن':'tone-up bb creme','زيت':'oil','ماسك':'mask','قناع':'mask','حبوب':'acne zink tea tree','بثور':'acne zink tea tree','زنك':'zinc zink','بانثينول':'panthenol','باليا':'balea','الفيردي':'alverde','الڤيردي':'alverde','شيا':'shea sheabutter alverde','زبده الشيا':'shea sheabutter alverde','عضوي':'bio alverde','بدون سيليكون':'ohne silikone alverde haarmilch','تالف':'repair alverde keratin','احمرار':'redness zink panthenol','حلاقه':'shave shaving rasier razor','شيفنج':'shave shaving rasier razor','رغوه':'schaum foam','افوكادو':'avocado','مقشر':'peeling scrub','سكراب':'peeling scrub','تقشير':'peeling exfoliating','خوخ':'peach','واكس':'wax stick','ستيك':'wax stick','بيبي هير':'wax stick sleek','هيشان':'frizz wax repair haarmilch keratin bukle alverde','تصفيف':'styling wax kamm bukle','تجاعيد':'q10 anti-falten retinol retinal collagen','شيخوخه':'q10 retinol collagen','اوميجا':'q10','كيو10':'q10','برايمر':'q10 tone-up','دوالي':'venen','ساقين':'venen','اورده':'venen','ميفوليس':'mivolis','كستناء':'venen','اوكالبتوس':'venen','تشققات':'panthenol urea heel','اكواع':'panthenol urea','ركب':'panthenol urea','سودو':'zinksalbe','صودو':'zinksalbe','تسلخات':'zinksalbe panthenol','حفاضات':'zinksalbe','حكه':'zinksalbe','كافيين':'coffein caffeine','ايسانا':'isana','انبات':'coffein anagain tonikum kesh','تكثيف':'coffein anagain tonikum','تونيك':'tonikum tonic','تونك':'tonikum tonic','تونر':'tonic tonik','شجره الشاي':'tea tree','بروكسين':'procsin','هير ميلك':'haarmilch','ميلك':'haarmilch milk','تشابك':'haarmilch leave-in','ليف ان':'leave-in haarmilch bukle','حراره':'haarmilch keratin','سشوار':'haarmilch keratin','بيبي ليس':'haarmilch','ليلي':'night retinal wrapping','سكوالان':'squalane night','لافندر':'night perfume','كيراتين':'keratin','كرياتين':'keratin','بي بيوتي':'bee beauty','تقصف':'keratin repair haarmilch alverde','ديرمابلانينج':'dermaplaning','ديرما':'dermaplaning','شفرات':'razor dermaplaning','شفره':'razor dermaplaning','فلامنجو':'dermaplaning razor','شعر الوجه':'dermaplaning','كافيار':'caviar','كفيار':'caviar','طين':'clay','رؤوس سوداء':'caviar charcoal tea tree','مسام':'caviar charcoal sebum tea tree','عطر':'perfume musk عطور','برفان':'perfume musk عطور','لطافه':'lattafa','فلفت':'velvet','فيلفيت':'velvet','روز':'rose','عربيات':'arabiyat','لمسه حرير':'lamsat harir','جولد':'gold','للجنسين':'lamsat harir','كشمير':'كشمير lamsat','توفي':'التوفي lamsat','عنبر':'العنبر velvet','باتشولي':'الباتشولي velvet','مسك':'musk مسك','كويت شوب':'kuwait shop','حرير':'silk الحرير','رمان':'pomegranate الرمان','فواح':'musk perfume','طهاره':'musk مسك','تعطير':'perfume musk عطر','مناطق حساسه':'musk shaving','عرايس':'musk wax wrapping','مخمريه':'hair perfume musk','ميست':'body mist hair perfume peeling mist','بادي ميست':'body mist sweet sugar','بدي ميست':'body mist sweet sugar','شوجر':'sweet sugar','شوجري':'sweet sugar','سويت شوجر':'sweet sugar','بينك شوجر':'sweet sugar','كاندي':'sweet sugar','هير ميست':'hair perfume','معطر':'hair perfume musk','لوريال':'loreal retouch','شيب':'retouch صبغه','جذور':'retouch','صبغه':'retouch godrej henna','سبراي':'retouch spray','كيرلي':'bukle curls','مموج':'bukle curls','تموجات':'bukle curls','كريم شعر':'bukle haarmilch leave-in','رابنج':'wrapping','غلاف':'wrapping','كوبر':'copper','جلاس سكين':'wrapping glow','فوار':'mivolis effervescent قرص','حديد':'eisen iron','انيميا':'eisen b12','ب12':'b12','كالسيوم':'calcium','عظام':'calcium d3','ماغنسيوم':'magnesium','مغنيسيوم':'magnesium','عضلات':'magnesium calcium','اعصاب':'b12 magnesium calcium','مالتي':'multivitamin','مناعه':'vitamin c multivitamin','ارهاق':'b12 eisen magnesium','تعب':'b12 eisen magnesium','مكملات':'mivolis tetesept','تصبغات':'bright','قشره':'dandruff','تساقط':'fall coffein kesh'};function expandQ(q){let out=q;for(const k in SYN)if(q.includes(k))out+=' '+SYN[k];return out}
  function normalizeText(text) {
    return String(text ?? '')
      .toLowerCase()
      .replace(/[أإآٱ]/g, 'ا')
      .replace(/ة/g, 'ه')
      .replace(/ى/g, 'ي')
      .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
      .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 0x0660))
      .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 0x06F0))
      .trim();
  }

  function formatMoney(amount) {
    return `${Number(amount).toLocaleString('en-US')} ج.م`;
  }

  function showToast(message) {
    if (!dom.toast) return;
    dom.toast.textContent = message;
    dom.toast.classList.add('show');
    clearTimeout(state.toastTimer);
    state.toastTimer = setTimeout(() => {
      dom.toast.classList.remove('show');
    }, 2600);
  }

  function lockBody(locked) {
    document.body.classList.toggle('scroll-locked', locked);
  }

  function isAnyOverlayOpen() {
    return (
      dom.sideMenu.classList.contains('open') ||
      dom.cartDrawer.classList.contains('open') ||
      dom.modalBackdrop.classList.contains('open')
    );
  }

  function syncOverlayLock() {
    const drawerOpen = dom.sideMenu.classList.contains('open') || dom.cartDrawer.classList.contains('open');
    dom.overlay.classList.toggle('open', drawerOpen);
    dom.overlay.setAttribute('aria-hidden', String(!drawerOpen));
    lockBody(isAnyOverlayOpen());
  }

  /* ========================================================================
     Initialization & Data Fetching
     ======================================================================== */

  function cacheDom() {
    dom.siteHeader = document.getElementById('siteHeader');
    dom.menuBtn = document.getElementById('menuBtn');
    dom.menuTooltip = document.getElementById('menuTooltip');
    dom.menuTooltipOpen = document.getElementById('menuTooltipOpen');
    dom.menuTooltipClose = document.getElementById('menuTooltipClose');
    dom.closeMenuBtn = document.getElementById('closeMenuBtn');
    dom.sideMenu = document.getElementById('sideMenu');
    dom.brandHome = document.getElementById('brandHome');
    dom.focusSearchBtn = document.getElementById('focusSearchBtn');
    dom.wishlistFilterBtn = document.getElementById('wishlistFilterBtn');
    dom.wishCount = document.getElementById('wishCount');
    dom.cartBtn = document.getElementById('cartBtn');
    dom.cartCount = document.getElementById('cartCount');
    dom.cartDrawer = document.getElementById('cartDrawer');
    dom.closeCartBtn = document.getElementById('closeCartBtn');
    dom.clearCartBtn = document.getElementById('clearCartBtn');
    dom.lastOrderBanner = document.getElementById('lastOrderBanner');
    dom.shipBar = document.getElementById('shipBar');
    dom.cartChecker = document.getElementById('cartChecker');
    dom.cartTools = document.getElementById('cartTools');
    dom.cartLines = document.getElementById('cartLines');
    dom.cartSummary = document.getElementById('cartSummary');
    dom.checkoutSection = document.getElementById('checkoutSection');
    dom.checkoutForm = document.getElementById('checkoutForm');
    dom.custName = document.getElementById('custName');
    dom.custPhone = document.getElementById('custPhone');
    dom.custAddress = document.getElementById('custAddress');
    dom.payMethod = document.getElementById('payMethod');
    dom.orderNote = document.getElementById('orderNote');
    dom.fieldName = document.getElementById('fieldName');
    dom.fieldPhone = document.getElementById('fieldPhone');
    dom.fieldAddress = document.getElementById('fieldAddress');
    dom.overlay = document.getElementById('overlay');
    dom.modalBackdrop = document.getElementById('modalBackdrop');
    dom.modalSheet = document.getElementById('modalSheet');
    dom.compareTray = document.getElementById('compareTray');
    dom.searchInput = document.getElementById('searchInput');
    dom.searchClearBtn = document.getElementById('searchClearBtn');
    dom.concernFilter = document.getElementById('concernFilter');
    dom.priceFilter = document.getElementById('priceFilter');
    dom.sortFilter = document.getElementById('sortFilter');
    dom.sectionChips = document.getElementById('sectionChips');
    dom.activeFiltersBar = document.getElementById('activeFiltersBar');
    dom.activeFiltersInfo = document.getElementById('activeFiltersInfo');
    dom.clearFiltersBtn = document.getElementById('clearFiltersBtn');
    dom.app = document.getElementById('app');
    dom.backTopBtn = document.getElementById('backTopBtn');
    dom.toast = document.getElementById('toast');
    dom.heroSkinQuizBtn = document.getElementById('heroSkinQuizBtn');
    dom.heroHairQuizBtn = document.getElementById('heroHairQuizBtn');
  }

  async function loadCatalog() {
    try {
      const [prodRes, secRes] = await Promise.all([
        fetch('products.json', { cache: 'no-cache' }),
        fetch('sections.json', { cache: 'no-cache' })
      ]);

      if (!prodRes.ok || !secRes.ok) {
        throw new Error('تعذر تحميل بيانات المنتجات');
      }

      const prodData = await prodRes.json();
      const secData = await secRes.json();

      const rawProducts = Array.isArray(prodData) ? prodData : (prodData.products || []);
      const rawSections = Array.isArray(secData) ? secData : (secData.sections || []);

      state.products = rawProducts.map((p, index) => {
        const price = Number(p.price) || 0;
        const shortAr = p.short_ar || p.section || '';
        const suitableFor = p.suitable_for || 'مناسب للاستخدام اليومي حسب تعليمات العبوة';

        const enriched = {
          ...p,
          price,
          price_text: formatMoney(price),
          short_ar: shortAr,
          suitable_for: suitableFor,
          _index: index,
          _haystack: normalizeText(`${p.name} ${shortAr} ${suitableFor} ${p.description} ${p.section} ${p.size || ''}`)
        };
        state.productMap.set(enriched.id, enriched);
        return enriched;
      });

      const sectionCounts = new Map();
      for (const p of state.products) {
        sectionCounts.set(p.section_id, (sectionCounts.get(p.section_id) || 0) + 1);
      }

      state.sections = rawSections
        .slice()
        .sort((a, b) => (a.order || 0) - (b.order || 0))
        .map(s => {
          const item = {
            ...s,
            product_count: sectionCounts.get(s.section_id) ?? s.product_count ?? 0
          };
          state.sectionMap.set(item.section_id, item);
          return item;
        });

      // Prune stale IDs from persisted cart & wishlist
      let cartDirty = false;
      for (const id of Object.keys(state.cart)) {
        if (!state.productMap.has(id) || state.cart[id] <= 0) {
          delete state.cart[id];
          cartDirty = true;
        }
      }
      if (cartDirty) saveJson(CONFIG.storageCartKey, state.cart);

      const validWish = [...state.wishlist].filter(id => state.productMap.has(id));
      state.wishlist = new Set(validWish);
      saveJson(CONFIG.storageWishKey, validWish);

      restoreCustomerForm();
      renderSectionChips();
      renderCatalog();
      updateHeaderCounters();
      renderCompareTray();
      openDeepLinkedProduct();
    } catch (err) {
      dom.app.innerHTML = `
        <div class="empty-state">
          <h3>تعذر تحميل المنتجات حالياً</h3>
          <p>تأكد من اتصالك بالإنترنت وحاول مرة تانية.</p>
          <button type="button" class="btn btn-primary" data-action="retry-load">إعادة المحاولة</button>
        </div>
      `;
    }
  }

  function openDeepLinkedProduct() {
    const params = new URLSearchParams(window.location.search);
    const routineParam = params.get('routine');
    if (routineParam) {
      const entries = parseRoutineParam(routineParam);
      if (entries.length) {
        openSharedRoutineModal(entries);
        return;
      }
    }
    const productId = params.get('product');
    if (productId && state.productMap.has(productId)) {
      openProductModal(productId, { pushUrl: false });
    }
  }

  /* ========================================================================
     Filtering, Sorting & Rendering
     ======================================================================== */

  function hasActiveFilters() {
    const f = state.filters;
    return Boolean(
      f.section !== 'all' ||
      f.quickGroup ||
      f.concern ||
      f.maxPrice < 99999 ||
      f.sort !== 'default' ||
      f.query ||
      f.wishlistOnly
    );
  }

  function getFilteredProducts() {
    const f = state.filters;
    const normQuery = normalizeText(expandQ(normalizeText(f.query)));
    const queryTerms = normQuery ? normQuery.split(/\s+/).filter(Boolean) : [];
    const concernRule = f.concern ? CONCERN_RULES[f.concern] : null;
    const groupRule = f.quickGroup ? QUICK_GROUPS[f.quickGroup] : null;

    const list = state.products.filter(p => {
      if (p.price > f.maxPrice) return false;
      if (f.wishlistOnly && !state.wishlist.has(p.id)) return false;
      if (f.section !== 'all' && p.section_id !== f.section) return false;
      if (groupRule && !groupRule.sections.includes(p.section_id)) return false;

      if (concernRule) {
        if (concernRule.sections.length && !concernRule.sections.includes(p.section_id)) {
          return false;
        }
        if (concernRule.keywords.length) {
          const matched = concernRule.keywords.some(k => p._haystack.includes(normalizeText(k)));
          if (!matched) return false;
        }
      }

      if (queryTerms.length) {
        const matchedAll = queryTerms.some(term => p._haystack.includes(term));
        if (!matchedAll) return false;
      }

      return true;
    });

    if (f.sort === 'price_asc') {
      list.sort((a, b) => a.price - b.price || a._index - b._index);
    } else if (f.sort === 'price_desc') {
      list.sort((a, b) => b.price - a.price || a._index - b._index);
    }

    return list;
  }

  function renderSectionChips() {
    const f = state.filters;
    const allActive = f.section === 'all' && !f.quickGroup && !f.wishlistOnly;

    const chipsHtml = [
      `<button type="button" class="chip ${allActive ? 'active' : ''}" role="tab" aria-selected="${allActive}" data-action="set-section" data-section="all">
        كل المنتجات <span class="chip-count">(${state.products.length})</span>
      </button>`
    ];

    for (const s of state.sections) {
      if (!s.product_count) continue;
      const isActive = f.section === s.section_id && !f.wishlistOnly;
      chipsHtml.push(
        `<button type="button" class="chip ${isActive ? 'active' : ''}" role="tab" aria-selected="${isActive}" data-action="set-section" data-section="${escapeHtml(s.section_id)}">
          ${escapeHtml(s.label)} <span class="chip-count">(${s.product_count})</span>
        </button>`
      );
    }

    dom.sectionChips.innerHTML = chipsHtml.join('');
  }

  function renderActiveFiltersBar(resultCount) {
    const f = state.filters;
    const active = hasActiveFilters();
    dom.activeFiltersBar.classList.toggle('visible', active);
    if (!active) return;

    const tags = [];
    if (f.wishlistOnly) tags.push('❤️ المفضلة');
    if (f.quickGroup && QUICK_GROUPS[f.quickGroup]) tags.push(QUICK_GROUPS[f.quickGroup].label);
    if (f.section !== 'all' && state.sectionMap.has(f.section)) tags.push(state.sectionMap.get(f.section).label);
    if (f.concern && CONCERN_RULES[f.concern]) tags.push(CONCERN_RULES[f.concern].label);
    if (f.maxPrice < 99999) tags.push(`حتى ${formatMoney(f.maxPrice)}`);
    if (f.query) tags.push(`بحث: "${f.query}"`);
    if (f.sort === 'price_asc') tags.push('الأقل سعراً');
    if (f.sort === 'price_desc') tags.push('الأعلى سعراً');

    dom.activeFiltersInfo.innerHTML = `
      <span>النتائج: <strong>${resultCount}</strong> منتج</span>
      ${tags.map(t => `<span class="filter-tag">${escapeHtml(t)}</span>`).join('')}
    `;
  }

  function renderProductCard(p, eager = false) {
    const qty = state.cart[p.id] || 0;
    const isSaved = state.wishlist.has(p.id);
    const isCompared = state.compare.includes(p.id);
    const loadingAttr = eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"';

    const actionHtml = qty > 0
      ? `<div class="card-stepper" aria-label="التحكم في الكمية">
          <button type="button" data-action="cart-dec" data-id="${escapeHtml(p.id)}" aria-label="تقليل الكمية">−</button>
          <span>${qty} في السلة</span>
          <button type="button" data-action="cart-inc" data-id="${escapeHtml(p.id)}" aria-label="زيادة الكمية">+</button>
        </div>`
      : `<button type="button" class="add-btn" data-action="cart-add" data-id="${escapeHtml(p.id)}">
          <span>ضيف للسلة</span>
          <span aria-hidden="true">+</span>
        </button>`;

    return `
      <article class="card" data-product-id="${escapeHtml(p.id)}">
        <div class="card-media" data-action="open-product" data-id="${escapeHtml(p.id)}">
          <button type="button" class="compare-btn ${isCompared ? 'active' : ''}" data-action="toggle-compare" data-id="${escapeHtml(p.id)}" aria-label="${isCompared ? 'إزالة من المقارنة' : 'إضافة للمقارنة'}" aria-pressed="${isCompared}">
            ${isCompared ? '✓ مقارنة' : 'قارن ⇄'}
          </button>
          <button type="button" class="wish-btn ${isSaved ? 'saved' : ''}" data-action="toggle-wish" data-id="${escapeHtml(p.id)}" aria-label="${isSaved ? 'إزالة من المفضلة' : 'حفظ في المفضلة'}" aria-pressed="${isSaved}">
            <svg viewBox="0 0 24 24" fill="${isSaved ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
              <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21.3l7.8-7.8 1-1.1a5.5 5.5 0 0 0 0-7.8z"></path>
            </svg>
          </button>
          <img ${loadingAttr} src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" width="300" height="300">
        </div>

        <div class="card-body">
          <div class="card-meta">
            <span>${escapeHtml(p.section)}</span>
            ${p.size ? `<span>${escapeHtml(p.size)}</span>` : ''}
          </div>
          <h3 class="card-title" data-action="open-product" data-id="${escapeHtml(p.id)}">${escapeHtml(p.name)}</h3>
          <p class="card-subtitle">${escapeHtml(p.short_ar)}</p>
          <div class="price-row">
            <span class="price">${escapeHtml(p.price_text)}</span>
          </div>
          <div class="card-action">${actionHtml}</div>
        </div>
      </article>
    `;
  }

  function renderCatalog() {
    const list = getFilteredProducts();
    const filteredMode = hasActiveFilters();
    renderActiveFiltersBar(list.length);

    if (!list.length) {
      const emptyMsg = state.filters.wishlistOnly
        ? 'لسه محفظتش منتجات في المفضلة. اضغط على القلب في أي منتج عشان ترجعله بسهولة.'
        : 'مفيش منتجات مطابقة للفلاتر الحالية. جرّب تغيّر كلمة البحث أو تمسح الفلاتر.';
      dom.app.innerHTML = `
        <div class="empty-state">
          <h3>مفيش نتائج مطابقة</h3>
          <p>${emptyMsg}</p>
          <button type="button" class="btn btn-primary" data-action="clear-filters">عرض كل المنتجات</button>
        </div>
      `;
      return;
    }

    if (filteredMode) {
      dom.app.innerHTML = `
        <div class="catalog-section" style="margin-top:16px">
          <div class="grid">
            ${list.map((p, idx) => renderProductCard(p, idx < 6)).join('')}
          </div>
        </div>
      `;
      return;
    }

    let renderedCount = 0;
    const html = state.sections.map(sec => {
      const items = list.filter(p => p.section_id === sec.section_id);
      if (!items.length) return '';
      const cardsHtml = items.map(p => {
        const card = renderProductCard(p, renderedCount < 6);
        renderedCount++;
        return card;
      }).join('');

      return `
        <section class="catalog-section" id="sec-${escapeHtml(sec.section_id)}">
          <div class="section-header">
            <h2 class="section-title">
              ${escapeHtml(sec.label)}
              <span class="section-badge">${items.length}</span>
            </h2>
            <button type="button" class="section-view-all" data-action="set-section" data-section="${escapeHtml(sec.section_id)}">
              عرض القسم فقط ←
            </button>
          </div>
          <div class="grid">${cardsHtml}</div>
        </section>
      `;
    }).join('');

    dom.app.innerHTML = html;
  }

  function refreshCardState(productId) {
    const card = dom.app.querySelector(`.card[data-product-id="${CSS.escape(productId)}"]`);
    if (!card) return;
    const p = state.productMap.get(productId);
    if (!p) return;

    const actionSlot = card.querySelector('.card-action');
    const qty = state.cart[productId] || 0;
    if (actionSlot) {
      actionSlot.innerHTML = qty > 0
        ? `<div class="card-stepper" aria-label="التحكم في الكمية">
            <button type="button" data-action="cart-dec" data-id="${escapeHtml(p.id)}" aria-label="تقليل الكمية">−</button>
            <span>${qty} في السلة</span>
            <button type="button" data-action="cart-inc" data-id="${escapeHtml(p.id)}" aria-label="زيادة الكمية">+</button>
          </div>`
        : `<button type="button" class="add-btn" data-action="cart-add" data-id="${escapeHtml(p.id)}">
            <span>ضيف للسلة</span>
            <span aria-hidden="true">+</span>
          </button>`;
    }

    const wishBtn = card.querySelector('.wish-btn');
    const isSaved = state.wishlist.has(productId);
    if (wishBtn) {
      wishBtn.classList.toggle('saved', isSaved);
      wishBtn.setAttribute('aria-pressed', String(isSaved));
      wishBtn.setAttribute('aria-label', isSaved ? 'إزالة من المفضلة' : 'حفظ في المفضلة');
      const svg = wishBtn.querySelector('svg');
      if (svg) svg.setAttribute('fill', isSaved ? 'currentColor' : 'none');
    }

    const compareBtn = card.querySelector('.compare-btn');
    const isCompared = state.compare.includes(productId);
    if (compareBtn) {
      compareBtn.classList.toggle('active', isCompared);
      compareBtn.setAttribute('aria-pressed', String(isCompared));
      compareBtn.setAttribute('aria-label', isCompared ? 'إزالة من المقارنة' : 'إضافة للمقارنة');
      compareBtn.textContent = isCompared ? '✓ مقارنة' : 'قارن ⇄';
    }
  }

  /* ========================================================================
     Cart & Wishlist Operations
     ======================================================================== */

  function updateHeaderCounters() {
    const totalQty = Object.values(state.cart).reduce((sum, n) => sum + n, 0);
    dom.cartCount.textContent = String(totalQty);

    const wishTotal = state.wishlist.size;
    dom.wishCount.textContent = String(wishTotal);
    dom.wishCount.dataset.empty = String(wishTotal === 0);
    dom.wishlistFilterBtn.classList.toggle('active', state.filters.wishlistOnly);
    dom.wishlistFilterBtn.setAttribute('aria-pressed', String(state.filters.wishlistOnly));
  }

  function updateCart(productId, delta, { silent = false } = {}) {
    const p = state.productMap.get(productId);
    if (!p) return;

    const next = (state.cart[productId] || 0) + delta;
    if (next <= 0) {
      delete state.cart[productId];
      if (!silent) showToast(`تم حذف ${p.name.split(/[،,]/)[0]} من السلة`);
    } else {
      state.cart[productId] = next;
      if (!silent && delta > 0) showToast(`تمت الإضافة للسلة ✓`);
    }

    saveJson(CONFIG.storageCartKey, state.cart);
    updateHeaderCounters();
    refreshCardState(productId);

    if (dom.cartDrawer.classList.contains('open')) {
      renderCartDrawer();
    }
    if (state.activeModal?.type === 'product' && state.activeModal.id === productId) {
      openProductModal(productId, { pushUrl: false });
    }
  }

  function addBatchToCart(ids) {
    let added = 0;
    for (const id of ids) {
      if (state.productMap.has(id)) {
        state.cart[id] = (state.cart[id] || 0) + 1;
        refreshCardState(id);
        added++;
      }
    }
    if (added > 0) {
      saveJson(CONFIG.storageCartKey, state.cart);
      updateHeaderCounters();
      showToast(`تمت إضافة ${added} منتجات للروتين في السلة ✓`);
    }
  }

  function toggleWishlist(productId) {
    const p = state.productMap.get(productId);
    if (!p) return;

    if (state.wishlist.has(productId)) {
      state.wishlist.delete(productId);
      showToast('تمت الإزالة من المفضلة');
    } else {
      state.wishlist.add(productId);
      showToast('تم الحفظ في المفضلة ❤️');
    }

    saveJson(CONFIG.storageWishKey, [...state.wishlist]);
    updateHeaderCounters();

    if (state.filters.wishlistOnly) {
      renderCatalog();
    } else {
      refreshCardState(productId);
    }

    if (state.activeModal?.type === 'product' && state.activeModal.id === productId) {
      openProductModal(productId, { pushUrl: false });
    }
  }

  function getCartItems() {
    return Object.entries(state.cart)
      .map(([id, qty]) => ({ product: state.productMap.get(id), qty }))
      .filter(entry => entry.product && entry.qty > 0);
  }

  function analyzeCartRoutine(items) {
    const faceSections = new Set(['cleansers', 'serums', 'skincreams', 'sunscreen', 'masks']);
    const isFaceItem = p => faceSections.has(p.section_id) || p.id === 'procsin-tea-tree-tonic' || p.id === 'biodegradable-dermaplaning-razor';

    const faceItems = items.map(x => x.product).filter(isFaceItem);
    const retinoids = faceItems.filter(p => /retinal|retinol|ريتينال|ريتينول/.test(p._haystack));
    const vitCLeaveOn = faceItems.filter(p => p.section_id !== 'cleansers' && /vitamin c|vita c|فيتامين سي/.test(p._haystack));
    const spicules = faceItems.filter(p => /spicule|سبيكيول|dermaplaning|ديرمابلانينج/.test(p._haystack));
    const exfoliants = faceItems.filter(p => p.id === 'procsin-tea-tree-tonic' || (p.section_id === 'masks' && /charcoal|peel|فحم|كافيار/.test(p._haystack)) || p.id === 'bee-beauty-clay-soap');
    const sunscreens = items.map(x => x.product).filter(p => p.section_id === 'sunscreen');
    const hasSunscreen = sunscreens.length > 0;
    const hasBarrierCream = faceItems.some(p =>
      p.section_id === 'skincreams' &&
      !/retinal|retinol|spicule|ريتينال|ريتينول|سبيكيول/.test(p._haystack)
    );
    const hasCleanser = items.some(x => x.product.section_id === 'cleansers');
    const hasStrongActives = retinoids.length > 0 || vitCLeaveOn.length > 0 || spicules.length > 0 || exfoliants.length > 0;

    const checks = [];
    let hasWarning = false;

    if (retinoids.length >= 2) {
      hasWarning = true;
      checks.push({
        level: 'warn',
        text: `⚠️ عندك ${retinoids.length} منتجات ريتينول/ريتينال في السلة — اختاري منتج واحد بس عشان متجهديش بشرتك.`,
        actionHtml: retinoids.length <= 3
          ? `<button type="button" class="checker-quick-add" data-action="compare-ids" data-ids="${escapeHtml(retinoids.map(r => r.id).join(','))}">قارني بينهم دلوقتي ⇄</button>`
          : ''
      });
    }

    if (sunscreens.length >= 2) {
      checks.push({
        level: 'tip',
        text: `☀️ عندك ${sunscreens.length} واقيات شمس في السلة — حابة تقارني بينهم وتختاري الأنسب لبشرتك؟`,
        actionHtml: sunscreens.length <= 3
          ? `<button type="button" class="checker-quick-add" data-action="compare-ids" data-ids="${escapeHtml(sunscreens.map(s => s.id).join(','))}">قارني بينهم دلوقتي ⇄</button>`
          : ''
      });
    }

    if (retinoids.length && vitCLeaveOn.length) {
      hasWarning = true;
      checks.push({
        level: 'warn',
        text: '⚠️ الريتينال/الريتينول + فيتامين سي مينفعش يتحطوا في نفس الوقت — استخدمي فيتامين سي الصبح، والريتينال بالليل فقط.'
      });
    }

    if (retinoids.length && (spicules.length || exfoliants.length)) {
      hasWarning = true;
      checks.push({
        level: 'warn',
        text: '⚠️ تجنّبي استخدام الريتينال/الريتينول في نفس ليلة السبيكيول أو المقشّرات أو الديرمابلانينج — بدّلي بينهم في ليالي مختلفة.'
      });
    } else if (spicules.length && exfoliants.length) {
      hasWarning = true;
      checks.push({
        level: 'warn',
        text: '⚠️ افصلي بين السبيكيول/الديرمابلانينج والمقشّرات أو تونر شجرة الشاي بـ 48 ساعة لحماية حاجز البشرة.'
      });
    }

    const sunOilFree = state.productMap.get('farmstay-uv-defence-sun-cream') || state.products.find(p => p.section_id === 'sunscreen');
    const sunToneUp = state.productMap.get('farmstay-hyaluronic-toneup-sun-cream');
    if (faceItems.length > 0 && !hasSunscreen && sunOilFree) {
      if (hasStrongActives) hasWarning = true;
      const sunBtns = [
        `<button type="button" class="checker-quick-add" data-action="cart-add" data-id="${escapeHtml(sunOilFree.id)}">+ واقي شمس Oil-Free (${escapeHtml(sunOilFree.price_text)})</button>`,
        sunToneUp && sunToneUp.id !== sunOilFree.id
          ? `<button type="button" class="checker-quick-add" data-action="cart-add" data-id="${escapeHtml(sunToneUp.id)}">+ واقي شمس تون أب هيالورونيك (${escapeHtml(sunToneUp.price_text)})</button>`
          : ''
      ].filter(Boolean).join('');
      checks.push({
        level: hasStrongActives ? 'warn' : 'tip',
        text: hasStrongActives
          ? '☀️ روتينك فيه مواد فعالة ومحتاج واقي شمس إلزامي الصبح لحماية بشرتك من التصبغات.'
          : '☀️ ناقص روتين بشرتك واقي شمس يومي عشان تحافظي على نضارة بشرتك.',
        actionHtml: `<div style="display:flex;flex-wrap:wrap;gap:6px">${sunBtns}</div>`
      });
    }

    if ((retinoids.length || spicules.length || exfoliants.length) && !hasBarrierCream) {
      const barrierPick = state.productMap.get('mivolis-panthenol-7') || state.productMap.get('dralthea-345-relief');
      if (barrierPick) {
        checks.push({
          level: 'tip',
          text: '🛡️ مع المواد القوية يُنصح بكريم مهدئ لترميم حاجز البشرة وتقليل أي جفاف.',
          actionHtml: `<button type="button" class="checker-quick-add" data-action="cart-add" data-id="${escapeHtml(barrierPick.id)}">+ ضيفي كريم ترميم (${escapeHtml(barrierPick.price_text)})</button>`
        });
      }
    }

    if (faceItems.length >= 2 && !hasCleanser && (hasSunscreen || retinoids.length)) {
      const cleanserPick = state.productMap.get('3w-clinic-snail-cleanser') || state.products.find(p => p.section_id === 'cleansers');
      if (cleanserPick) {
        checks.push({
          level: 'tip',
          text: '🫧 لو معندكيش غسول لطيف للروتين ده، تقدري تضيفي غسول مناسب هنا:',
          actionHtml: `<button type="button" class="checker-quick-add" data-action="cart-add" data-id="${escapeHtml(cleanserPick.id)}">+ ضيفي غسول (${escapeHtml(cleanserPick.price_text)})</button>`
        });
      }
    }

    if (retinoids.length || spicules.length) {
      const planType = retinoids.length ? 'retinol' : 'spicule';
      checks.push({
        level: 'tip',
        iconHtml: CAL_JAN14_ICON,
        text: 'سلتك فيها مادة فعالة قوية — شوفي جدول البداية التدريجي 14/28 يوم عشان بشرتك تتعود بأمان.',
        actionHtml: `<button type="button" class="checker-quick-add" data-action="open-starter-plan" data-type="${planType}">عرض خطة البداية 14/28 يوم</button>`
      });
    }

    if (!hasWarning) {
      checks.unshift({
        level: 'ok',
        text: items.length >= 2
          ? '✅ ممتاز! منتجات سلتك متوافقة ومفيش أي تعارض بين المكوّنات.'
          : '✅ اختيار ممتاز! تقدري تكمّلي روتينك أو تطلبي على طول.'
      });
    }

    return checks;
  }

  function renderCartCheckerHtml(items) {
    if (!items.length) return '';
    const checks = analyzeCartRoutine(items);
    if (!checks.length) return '';
    return `
      <div class="cart-checker" aria-label="فاحص الروتين وتعارض المكوّنات">
        <div class="cart-checker-title">🧪 فاحص الروتين وتعارض المكوّنات</div>
        ${checks.map(c => `
          <div class="checker-item ${c.level}">
            <span>${c.iconHtml || ''}${escapeHtml(c.text)}</span>
            ${c.actionHtml || ''}
          </div>
        `).join('')}
      </div>
    `;
  }

  function renderLastOrderBanner() {
    if (!dom.lastOrderBanner) return;
    const saved = state.lastOrder;
    if (!saved || !Array.isArray(saved.items) || !saved.items.length) {
      dom.lastOrderBanner.innerHTML = '';
      return;
    }
    const validEntries = saved.items.filter(x => state.productMap.has(x.id) && x.qty > 0);
    if (!validEntries.length) {
      dom.lastOrderBanner.innerHTML = '';
      return;
    }
    const totalCount = validEntries.reduce((sum, x) => sum + x.qty, 0);
    const totalPrice = validEntries.reduce((sum, x) => sum + state.productMap.get(x.id).price * x.qty, 0);
    dom.lastOrderBanner.innerHTML = `
      <div class="last-order-banner">
        <div>
          <strong>🔁 آخر طلب ليكي ${saved.date ? `(${escapeHtml(saved.date)})` : ''}</strong>
          <div style="font-size:12px;color:var(--ink-secondary)">${totalCount} قطع · ${formatMoney(totalPrice)}</div>
        </div>
        <button type="button" class="btn btn-primary" style="padding:7px 14px;font-size:12.5px" data-action="reorder-last">إعادة طلب آخر سلة</button>
      </div>
    `;
  }

  function reorderLastCart() {
    const saved = state.lastOrder;
    if (!saved || !Array.isArray(saved.items)) return;
    let restored = 0;
    for (const { id, qty } of saved.items) {
      if (state.productMap.has(id) && qty > 0) {
        state.cart[id] = (state.cart[id] || 0) + qty;
        refreshCardState(id);
        restored++;
      }
    }
    if (restored > 0) {
      saveJson(CONFIG.storageCartKey, state.cart);
      updateHeaderCounters();
      renderCartDrawer();
      showToast('تمت إعادة تحميل منتجات آخر سلة ✓');
    }
  }

  function renderCartDrawer() {
    const items = getCartItems();
    const hasItems = items.length > 0;
    dom.clearCartBtn.style.display = hasItems ? 'inline-block' : 'none';
    dom.checkoutSection.style.display = hasItems ? 'block' : 'none';

    renderLastOrderBanner();

    if (!hasItems) {
      dom.shipBar.innerHTML = '';
      if (dom.cartChecker) dom.cartChecker.innerHTML = '';
      if (dom.cartTools) dom.cartTools.innerHTML = '';
      dom.cartSummary.innerHTML = '';
      dom.cartLines.innerHTML = `
        <div class="empty-state" style="padding:36px 16px;margin:8px 0">
          <h3>سلتك فاضية حالياً</h3>
          <p>تصفّح المنتجات أو جرّب منشئ الروتين بالميزانية لترشيح روتين مناسب ليك.</p>
          <button type="button" class="btn btn-primary" data-action="close-cart">تصفّح المنتجات</button>
        </div>
      `;
      return;
    }

    const subtotal = items.reduce((sum, x) => sum + x.product.price * x.qty, 0);
    const isFreeShipping = subtotal >= CONFIG.freeShippingThreshold;
    const shipping = isFreeShipping ? 0 : CONFIG.shippingFee;
    const remaining = Math.max(0, CONFIG.freeShippingThreshold - subtotal);
    const pct = Math.min(100, Math.round((subtotal / CONFIG.freeShippingThreshold) * 100));

    dom.shipBar.innerHTML = `
      <div class="ship-progress ${isFreeShipping ? 'free' : ''}">
        <strong>${isFreeShipping ? '🎉 مبروك! حصلت على شحن مجاني' : `فاضلك ${formatMoney(remaining)} وتاخد شحن مجاني 🚚`}</strong>
        <div class="ship-track"><div class="ship-fill" style="width:${pct}%"></div></div>
      </div>
    `;

    if (dom.cartChecker) {
      dom.cartChecker.innerHTML = renderCartCheckerHtml(items);
    }

    if (dom.cartTools) {
      dom.cartTools.innerHTML = `
        <div class="cart-tools-row">
          <button type="button" class="cart-tool-btn" data-action="share-cart">🔗 مشاركة رابط السلة</button>
          <button type="button" class="cart-tool-btn" data-action="open-consult-cart">💬 اسألي عن السلة</button>
        </div>
      `;
    }

    dom.cartLines.innerHTML = items.map(({ product: p, qty }) => `
      <div class="cart-line">
        <img class="cart-thumb" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" width="58" height="58">
        <div>
          <div class="cart-line-title">${escapeHtml(p.name)}</div>
          <div class="cart-line-price">${formatMoney(p.price)} × ${qty} = <strong>${formatMoney(p.price * qty)}</strong></div>
        </div>
        <div class="cart-qty">
          <button type="button" data-action="cart-dec" data-id="${escapeHtml(p.id)}" aria-label="تقليل الكمية">−</button>
          <span>${qty}</span>
          <button type="button" data-action="cart-inc" data-id="${escapeHtml(p.id)}" aria-label="زيادة الكمية">+</button>
        </div>
      </div>
    `).join('');

    dom.cartSummary.innerHTML = `
      <div class="cart-summary">
        <div class="summary-row">
          <span>الإجمالي قبل الشحن</span>
          <strong>${formatMoney(subtotal)}</strong>
        </div>
        <div class="summary-row">
          <span>الشحن (جميع المحافظات)</span>
          <strong>${isFreeShipping ? 'مجاني' : formatMoney(shipping)}</strong>
        </div>
        <div class="summary-row grand">
          <span>الإجمالي النهائي</span>
          <span>${formatMoney(subtotal + shipping)}</span>
        </div>
      </div>
    `;
  }

  function restoreCustomerForm() {
    const saved = loadJson(CONFIG.storageCustomerKey, null);
    if (!saved) return;
    if (saved.name) dom.custName.value = saved.name;
    if (saved.phone) dom.custPhone.value = saved.phone;
    if (saved.address) dom.custAddress.value = saved.address;
    if (saved.payMethod) dom.payMethod.value = saved.payMethod;
  }

  function persistCustomerForm() {
    saveJson(CONFIG.storageCustomerKey, {
      name: dom.custName.value.trim(),
      phone: dom.custPhone.value.trim(),
      address: dom.custAddress.value.trim(),
      payMethod: dom.payMethod.value
    });
  }

  function validateCheckoutForm() {
    const name = dom.custName.value.trim();
    const rawPhone = normalizeText(dom.custPhone.value).replace(/[\s\-()]/g, '');
    const address = dom.custAddress.value.trim();

    const nameValid = name.length >= 2;
    const phoneValid = /^(\+?20)?0?1[0125]\d{8}$/.test(rawPhone);
    const addressValid = address.length >= 6;

    dom.fieldName.classList.toggle('invalid', !nameValid);
    dom.fieldPhone.classList.toggle('invalid', !phoneValid);
    dom.fieldAddress.classList.toggle('invalid', !addressValid);
    dom.custName.setAttribute('aria-invalid', String(!nameValid));
    dom.custPhone.setAttribute('aria-invalid', String(!phoneValid));
    dom.custAddress.setAttribute('aria-invalid', String(!addressValid));

    if (!nameValid) { dom.custName.focus(); return false; }
    if (!phoneValid) { dom.custPhone.focus(); return false; }
    if (!addressValid) { dom.custAddress.focus(); return false; }

    return true;
  }

  function submitWhatsAppOrder(event) {
    event.preventDefault();
    const items = getCartItems();
    if (!items.length) {
      showToast('السلة فاضية حالياً');
      return;
    }

    if (!validateCheckoutForm()) {
      showToast('يرجى استكمال بيانات التوصيل المطلوبة');
      return;
    }

    persistCustomerForm();

    const subtotal = items.reduce((sum, x) => sum + x.product.price * x.qty, 0);
    const isFree = subtotal >= CONFIG.freeShippingThreshold;
    const shipping = isFree ? 0 : CONFIG.shippingFee;

    // Save last order for 1-click reorder
    state.lastOrder = {
      date: new Date().toLocaleDateString('ar-EG', { day: 'numeric', month: 'short' }),
      items: items.map(({ product: p, qty }) => ({ id: p.id, qty })),
      total: subtotal
    };
    saveJson(CONFIG.storageLastOrderKey, state.lastOrder);
    renderLastOrderBanner();

    const lines = [
      'طلب جديد من متجر Kutila 🛍️',
      '',
      ...items.map(({ product: p, qty }) => `• ${p.name} × ${qty} = ${formatMoney(p.price * qty)}`),
      '',
      `الإجمالي قبل الشحن: ${formatMoney(subtotal)}`,
      `الشحن: ${isFree ? 'مجاني' : formatMoney(shipping)}`,
      `الإجمالي النهائي: ${formatMoney(subtotal + shipping)}`,
      '',
      `الاسم: ${dom.custName.value.trim()}`,
      `الهاتف: ${dom.custPhone.value.trim()}`,
      `العنوان: ${dom.custAddress.value.trim()}`,
      `طريقة الدفع: ${dom.payMethod.value}`
    ];

    const note = dom.orderNote.value.trim();
    if (note) lines.push(`ملحوظة: ${note}`);

    const url = `https://wa.me/${CONFIG.waPhone}?text=${encodeURIComponent(lines.join('\n'))}`;
    window.open(url, '_blank', 'noopener');
  }

  /* ========================================================================
     Drawers & Modals
     ======================================================================== */

  function getSessionFlag(key) {
    try {
      return sessionStorage.getItem(key) === '1';
    } catch {
      return false;
    }
  }

  function setSessionFlag(key) {
    try {
      sessionStorage.setItem(key, '1');
    } catch {
      // Ignore storage errors
    }
  }

  function syncMenuDotState() {
    if (!dom.menuBtn) return;
    if (getSessionFlag('kutilaMenuOpened')) {
      dom.menuBtn.classList.add('hint-seen');
    }
  }

  function hideMenuTooltip({ markSeen = true } = {}) {
    clearTimeout(state.menuHintScheduleTimer);
    clearTimeout(state.menuHintTimer);
    state.menuHintScheduleTimer = null;
    state.menuHintTimer = null;
    if (markSeen) setSessionFlag('kutilaMenuHintSeen');
    if (!dom.menuTooltip) return;
    dom.menuTooltip.classList.remove('visible');
    dom.menuTooltip.setAttribute('aria-hidden', 'true');
  }

  function showMenuTooltip() {
    if (!dom.menuTooltip) return;
    if (getSessionFlag('kutilaMenuHintSeen') || getSessionFlag('kutilaMenuOpened')) return;
    if (isAnyOverlayOpen()) return;
    const params = new URLSearchParams(window.location.search);
    if (params.has('product') || params.has('routine')) return;

    setSessionFlag('kutilaMenuHintSeen');
    dom.menuTooltip.classList.add('visible');
    dom.menuTooltip.setAttribute('aria-hidden', 'false');
    clearTimeout(state.menuHintTimer);
    state.menuHintTimer = setTimeout(() => {
      hideMenuTooltip({ markSeen: true });
    }, 7500);
  }

  function scheduleMenuTooltip(delay = 550) {
    if (getSessionFlag('kutilaMenuHintSeen') || getSessionFlag('kutilaMenuOpened')) return;
    const params = new URLSearchParams(window.location.search);
    if (params.has('product') || params.has('routine')) return;
    clearTimeout(state.menuHintScheduleTimer);
    state.menuHintScheduleTimer = setTimeout(() => {
      showMenuTooltip();
    }, delay);
  }

  function openMenu() {
    hideMenuTooltip({ markSeen: true });
    setSessionFlag('kutilaMenuOpened');
    if (dom.menuBtn) dom.menuBtn.classList.add('hint-seen');
    closeCart();
    dom.sideMenu.classList.add('open');
    dom.sideMenu.setAttribute('aria-hidden', 'false');
    dom.menuBtn.setAttribute('aria-expanded', 'true');
    syncOverlayLock();
  }

  function closeMenu() {
    dom.sideMenu.classList.remove('open');
    dom.sideMenu.setAttribute('aria-hidden', 'true');
    dom.menuBtn.setAttribute('aria-expanded', 'false');
    syncOverlayLock();
  }

  function openCart() {
    hideMenuTooltip({ markSeen: true });
    closeMenu();
    closeModal();
    renderCartDrawer();
    dom.cartDrawer.classList.add('open');
    dom.cartDrawer.setAttribute('aria-hidden', 'false');
    syncOverlayLock();
  }

  function closeCart() {
    dom.cartDrawer.classList.remove('open');
    dom.cartDrawer.setAttribute('aria-hidden', 'true');
    syncOverlayLock();
  }

  function showModal(html, { narrow = false, modalState = null } = {}) {
    hideMenuTooltip({ markSeen: true });
    closeMenu();
    if (dom.toast) dom.toast.classList.remove('show');
    state.activeModal = modalState;
    dom.modalSheet.classList.toggle('narrow', narrow);
    dom.modalSheet.innerHTML = `
      <button type="button" class="close-btn modal-close" data-action="close-modal" aria-label="إغلاق النافذة">×</button>
      ${html}
    `;
    dom.modalBackdrop.classList.add('open');
    dom.modalBackdrop.setAttribute('aria-hidden', 'false');
    dom.modalSheet.scrollTop = 0;
    syncOverlayLock();
  }

  function closeModal() {
    if (!dom.modalBackdrop.classList.contains('open')) return;
    dom.modalBackdrop.classList.remove('open');
    dom.modalBackdrop.setAttribute('aria-hidden', 'true');
    if (state.activeModal?.type === 'product' || state.activeModal?.type === 'shared-routine') {
      const url = new URL(window.location.href);
      let changed = false;
      if (url.searchParams.has('product')) { url.searchParams.delete('product'); changed = true; }
      if (url.searchParams.has('routine')) { url.searchParams.delete('routine'); changed = true; }
      if (changed) {
        window.history.replaceState({}, '', url.pathname + url.search + url.hash);
      }
    }
    state.activeModal = null;
    syncOverlayLock();
  }

  const PAIRING_MAP = {
    cleansers: ['serums', 'skincreams', 'sunscreen'],
    serums: ['cleansers', 'skincreams', 'sunscreen'],
    skincreams: ['cleansers', 'serums', 'sunscreen'],
    sunscreen: ['cleansers', 'serums', 'skincreams'],
    masks: ['cleansers', 'serums', 'skincreams'],
    shampoos: ['hairmasks', 'hairserums', 'hairoils'],
    hairoils: ['shampoos', 'hairserums', 'tonics'],
    hairserums: ['shampoos', 'hairmasks', 'hairstyling'],
    hairmasks: ['shampoos', 'hairserums', 'hairoils'],
    tonics: ['shampoos', 'hairoils', 'hairserums'],
    hairdyes: ['hairmasks', 'hairoils', 'hairserums'],
    hairstyling: ['hairserums', 'shampoos', 'hairoils'],
    bodyscrubs: ['bodycreams', 'bodyoils', 'deodorant'],
    bodycreams: ['bodyscrubs', 'bodyoils', 'perfumes'],
    bodyoils: ['bodyscrubs', 'bodycreams', 'perfumes'],
    deodorant: ['bodyscrubs', 'bodycreams', 'perfumes'],
    perfumes: ['bodycreams', 'bodyoils', 'deodorant'],
    shaving: ['bodycreams', 'bodyscrubs', 'bodyoils'],
    footcreams: ['footmasks', 'foottools', 'socks'],
    footmasks: ['footcreams', 'foottools', 'socks'],
    foottools: ['footcreams', 'footmasks', 'socks'],
    socks: ['footcreams', 'footmasks', 'foottools'],
    handcreams: ['footcreams', 'bodycreams', 'skincreams'],
    makeup: ['cleansers', 'sunscreen', 'serums'],
    supplements: ['serums', 'skincreams', 'hairserums'],
    oralcare: ['deodorant', 'perfumes', 'handcreams'],
    health: ['footcreams', 'skincreams', 'supplements'],
    beverages: ['supplements', 'handcreams', 'masks']
  };

  const CURATED_COMPANIONS = {
    'balea-rasier-schaum-avocado': ['soft-touch-razor', 'balea-aftershave', 'balea-sweet-peach-duschpeeling'],
    'soft-touch-razor': ['balea-rasier-schaum-avocado', 'balea-aftershave', 'balea-sweet-peach-duschpeeling'],
    'balea-aftershave': ['balea-rasier-schaum-avocado', 'soft-touch-razor', 'balea-sweet-peach-duschpeeling'],
    'mivolis-venen-gel': ['balea-urea-fusscreme-10', 'socks-cotton', 'mivolis-panthenol-7'],
    'isana-night-beauty-repair-serum': ['skin1004-centella-cleansing-oil', 'dralthea-345-relief', 'isana-night-beauty-handcreme'],
    'isana-tonikum-coffein': ['kesh-king-anti-hairfall-200', 'kesh-king-gold-100', 'balea-feuchtigkeit-haarmilch'],
    'balea-feuchtigkeit-haarmilch': ['balea-oil-repair-shampoo', 'balea-oil-repair-haarmaske', 'ebelin-stylingkamm'],
    'balea-wax-styling-stick': ['ebelin-stylingkamm', 'balea-feuchtigkeit-haarmilch', 'livon-serum'],
    'balea-zink-creme': ['skin1004-centella-cleansing-oil', 'axisy-made-for-me-essence', 'farmstay-uv-defence-sun-cream'],
    'biodegradable-dermaplaning-razor': ['skin1004-centella-cleansing-oil', 'dralthea-345-relief', 'farmstay-uv-defence-sun-cream'],
    'bee-beauty-hair-perfume-purple': ['balea-feuchtigkeit-haarmilch', 'bee-beauty-keratin-hair-oil', 'balea-wax-styling-stick'],
    'bee-beauty-hair-perfume-pink': ['balea-feuchtigkeit-haarmilch', 'bee-beauty-keratin-hair-oil', 'balea-wax-styling-stick'],
    'bee-beauty-bukle-curl-cream': ['revive-aloe-170', 'balea-oil-repair-haarmaske', 'ebelin-stylingkamm'],
    'procsin-tea-tree-tonic': ['bee-beauty-clay-soap', 'balea-zink-creme', 'farmstay-uv-defence-sun-cream'],
    'copper-co-collagen-night-wrapping-mask': ['dearboo-vitac-cleansing-oil', 'isana-night-beauty-repair-serum', 'dralthea-345-relief'],
    'mivolis-eisen-vitc-effervescent': ['mivolis-b12-effervescent', 'mivolis-vitc-effervescent', 'mivolis-multivitamin-effervescent'],
    'mivolis-b12-effervescent': ['mivolis-eisen-vitc-effervescent', 'mivolis-magnesium-effervescent', 'mivolis-multivitamin-effervescent'],
    'mivolis-calcium-effervescent': ['tetesept-d3', 'mivolis-magnesium-effervescent', 'mivolis-multivitamin-effervescent'],
    'mivolis-vitc-effervescent': ['mivolis-eisen-vitc-effervescent', 'mivolis-multivitamin-effervescent', 'tetesept-d3'],
    'mivolis-multivitamin-effervescent': ['mivolis-magnesium-effervescent', 'mivolis-calcium-effervescent', 'mivolis-vitc-effervescent'],
    'mivolis-magnesium-effervescent': ['mivolis-calcium-effervescent', 'mivolis-b12-effervescent', 'tetesept-d3'],
    'farmstay-hyaluronic-toneup-sun-cream': ['skin1004-centella-cleansing-oil', 'arencia-vitc-booster', 'dralthea-345-relief'],
    'alverde-repair-care-hair-oil': ['balea-oil-repair-shampoo', 'balea-oil-repair-haarmaske', 'balea-feuchtigkeit-haarmilch'],
    'kuwait-shop-white-silk-musk': ['balea-sweet-peach-duschpeeling', 'bee-beauty-hair-perfume-pink', 'balea-aftershave'],
    'kuwait-shop-pomegranate-musk': ['balea-sweet-peach-duschpeeling', 'bee-beauty-hair-perfume-purple', 'balea-aftershave'],
    'ivr-sweet-sugar-body-mist': ['kuwait-shop-white-silk-musk', 'balea-sweet-peach-duschpeeling', 'bee-beauty-hair-perfume-pink'],
    'lattafa-velvet-rose-edp': ['kuwait-shop-white-silk-musk', 'bee-beauty-hair-perfume-pink', 'ivr-sweet-sugar-body-mist'],
    'arabiyat-lamsat-harir-gold-edp': ['kuwait-shop-white-silk-musk', 'lattafa-velvet-rose-edp', 'bee-beauty-hair-perfume-purple']
  };

  const AFFINITY_CLUSTERS = [
    ['centella', 'cica', 'panthenol', 'zink', 'zinc', 'sebum', 'relief', 'tea tree', 'حبوب', 'احمرار', 'مهدئ', 'حساس'],
    ['vitamin c', 'vita c', 'niacinamide', 'txa', 'glutathione', 'radiat', 'glow', 'فيتامين سي', 'اشراق', 'تفتيح'],
    ['retinal', 'retinol', 'q10', 'collagen', 'nad', 'spicule', 'تجاعيد', 'شد'],
    ['hyaluronic', 'ceramide', 'milk', 'snail', 'aloe', 'urea', 'ترطيب', 'جفاف'],
    ['kesh', 'coffein', 'caffeine', 'anagain', 'onion', 'bhringaraj', 'تساقط', 'انبات'],
    ['oil repair', 'argan', 'keratin', 'frizz', 'haarmilch', 'leave-in', 'هيشان', 'تلف'],
    ['ketoconazole', 'dancel', 'قشره', 'فروه']
  ];

  function getComplementaryProducts(p) {
    const picked = [];
    const usedIds = new Set([p.id]);

    const addIfValid = item => {
      if (item && !usedIds.has(item.id) && picked.length < 3) {
        picked.push(item);
        usedIds.add(item.id);
      }
    };

    const curated = CURATED_COMPANIONS[p.id];
    if (curated) {
      for (const cid of curated) addIfValid(state.productMap.get(cid));
    }

    if (picked.length >= 3) return picked;

    const targetSections = (p.id === 'tenzero-cica-tonic' || p.id === 'procsin-tea-tree-tonic')
      ? ['cleansers', 'serums', 'skincreams']
      : (PAIRING_MAP[p.section_id] || ['cleansers', 'serums', 'skincreams']);

    const productBrand = normalizeText(p.name).split(/\s+/)[0] || '';
    const activeClusters = AFFINITY_CLUSTERS.filter(cluster =>
      cluster.some(kw => p._haystack.includes(normalizeText(kw)))
    );

    const scoreCandidate = (cand, targetSec) => {
      let score = 0;
      // Avoid cross-contaminating facial tonic into hair routines and vice versa
      if (targetSec === 'tonics' && (cand.id === 'tenzero-cica-tonic' || cand.id === 'procsin-tea-tree-tonic')) score -= 20;
      if (targetSec === 'shampoos' && /leave-in|leave in/.test(cand._haystack)) score -= 5;
      if (targetSec === 'bodycreams' && cand.id === 'balea-aftershave' && p.section_id !== 'shaving') score -= 6;
      if (p.section_id === 'makeup' && targetSec === 'cleansers' && /cleansing oil|زيت تنظيف|غسول زيتي/.test(cand._haystack)) score += 8;
      if (p.section_id === 'makeup' && targetSec === 'serums' && /q10|برايمر/.test(cand._haystack)) score += 6;
      if (p.section_id === 'sunscreen' && targetSec === 'cleansers' && /cleansing oil|زيت تنظيف|غسول زيتي/.test(cand._haystack)) score += 8;

      if (productBrand.length > 2 && normalizeText(cand.name).startsWith(productBrand)) {
        score += 2;
      }

      for (const cluster of activeClusters) {
        if (cluster.some(kw => cand._haystack.includes(normalizeText(kw)))) {
          score += 3;
        }
      }

      // Slight preference for balanced price proximity
      const priceDiff = Math.abs(cand.price - p.price);
      if (priceDiff <= 300) score += 1;

      return score;
    };

    for (const secId of targetSections) {
      if (picked.length >= 3) break;
      const candidates = state.products
        .filter(x => x.section_id === secId && !usedIds.has(x.id))
        .map(x => ({ x, score: scoreCandidate(x, secId) }))
        .sort((a, b) => b.score - a.score || a.x._index - b.x._index);

      if (candidates.length) {
        addIfValid(candidates[0].x);
      }
    }

    return picked;
  }

  /* ========================================================================
     Smart Features: Glossary, Starter Plan, Compare, Consult & Share Routine
     ======================================================================== */

  function detectProductIngredients(p) {
    const found = [];
    for (const ing of INGREDIENT_GLOSSARY) {
      const matched = ing.keywords.some(kw => {
        const normKw = normalizeText(kw);
        if (normKw === 'b5') return /\bb5\b/.test(p._haystack);
        if (normKw === 'cica') return /\bcica\b/.test(p._haystack);
        if (normKw === 'txa') return /\btxa\b/.test(p._haystack);
        if (normKw === 'q10') return /\bq10\b/.test(p._haystack);
        return p._haystack.includes(normKw);
      });
      if (matched) found.push(ing);
    }
    return found;
  }

  function detectStarterPlanType(p) {
    const faceSections = new Set(['cleansers', 'serums', 'skincreams', 'masks', 'tonics', 'shaving']);
    if (!faceSections.has(p.section_id)) return null;
    if (/retinal|retinol|ريتينال|ريتينول/.test(p._haystack)) return 'retinol';
    if (/spicule|سبيكيول/.test(p._haystack)) return 'spicule';
    if (p.id === 'procsin-tea-tree-tonic' || p.id === 'biodegradable-dermaplaning-razor' || (p.section_id === 'masks' && /charcoal|caviar|فحم|كافيار/.test(p._haystack))) {
      return 'exfoliant';
    }
    if ((p.section_id === 'serums' || p.section_id === 'skincreams') && /vitamin c|vita c|txa|glutathione|فيتامين سي|جلوتاثيون|ترانيكساميك/.test(p._haystack)) {
      return 'vitc';
    }
    return null;
  }

  function renderStarterPlanHtml(planType, days = state.planDays, { productId = '' } = {}) {
    const plan = STARTER_PLANS[planType] || STARTER_PLANS.retinol;
    const steps = days === 14 ? plan.days14 : plan.days28;
    const ctxAttr = productId ? ` data-product-id="${escapeHtml(productId)}"` : '';

    return `
      <div class="starter-plan-box" aria-label="خطة بداية تدريجية">
        <div class="starter-plan-head">
          <strong>${CAL_JAN14_ICON} ${escapeHtml(plan.title)}</strong>
          <div class="plan-tabs" role="tablist" aria-label="مدة خطة البداية">
            <button type="button" class="plan-tab ${days === 14 ? 'active' : ''}" data-action="set-plan-days" data-days="14" data-type="${escapeHtml(planType)}"${ctxAttr}>خطة 14 يوم</button>
            <button type="button" class="plan-tab ${days === 28 ? 'active' : ''}" data-action="set-plan-days" data-days="28" data-type="${escapeHtml(planType)}"${ctxAttr}>خطة 28 يوم</button>
          </div>
        </div>
        <p style="font-size:12.5px;color:var(--ink-secondary);margin-bottom:10px">${escapeHtml(plan.subtitle)}</p>
        <div class="plan-timeline">
          ${steps.map(s => `
            <div class="plan-week">
              <span class="plan-week-badge">${escapeHtml(s.badge)}</span>
              <span>${escapeHtml(s.text)}</span>
            </div>
          `).join('')}
        </div>
        <p style="font-size:12px;color:var(--accent-rose-deep);font-weight:600;margin-top:9px">${escapeHtml(plan.rule)}</p>
      </div>
    `;
  }

  function openStarterPlanModal(planType = state.planType || 'retinol', days = state.planDays || 28) {
    closeCart();
    state.planType = STARTER_PLANS[planType] ? planType : 'retinol';
    state.planDays = days === 14 ? 14 : 28;

    const tabs = [
      { id: 'retinol', label: '🌙 الريتينال والريتينول' },
      { id: 'spicule', label: '✨ السبيكيول (Spicule)' },
      { id: 'exfoliant', label: '🍃 المقشّرات وشجرة الشاي' },
      { id: 'vitc', label: '🍊 فيتامين سي وTXA' }
    ];

    const matchingProducts = state.products
      .filter(p => detectStarterPlanType(p) === state.planType)
      .slice(0, 4);

    const html = `
      <div class="quiz-body">
        <h2>${CAL_JAN14_ICON} خطة بداية 14/28 يوم للمواد القوية</h2>
        <p class="quiz-lead">جدول تدريجي يخلّي بشرتك تتعوّد على المواد الفعالة القوية بأمان ومن غير تهيج أو تقشير مزعج.</p>

        <div class="quiz-group">
          <span class="quiz-group-title">اختاري المادة الفعالة:</span>
          <div class="choice-grid">
            ${tabs.map(t => `
              <button type="button" class="choice-btn ${state.planType === t.id ? 'selected' : ''}" data-action="set-plan-type" data-type="${t.id}">${t.label}</button>
            `).join('')}
          </div>
        </div>

        ${renderStarterPlanHtml(state.planType, state.planDays)}

        ${matchingProducts.length ? `
          <div class="related-block" style="padding:14px 0 0;border-top:1px solid var(--border-hairline)">
            <h3>منتجات كوتيلا المناسبة للخطة دي</h3>
            <div class="related-list">
              ${matchingProducts.map(x => `
                <div class="related-item">
                  <img src="${escapeHtml(x.image)}" alt="${escapeHtml(x.name)}" data-action="open-product" data-id="${escapeHtml(x.id)}">
                  <div class="related-item-info">
                    <div class="routine-step-label">${escapeHtml(x.short_ar)}</div>
                    <div class="related-item-name" data-action="open-product" data-id="${escapeHtml(x.id)}">${escapeHtml(x.name)}</div>
                    <div class="related-item-price">${escapeHtml(x.price_text)}</div>
                  </div>
                  <button type="button" class="mini-add" data-action="cart-add" data-id="${escapeHtml(x.id)}">ضيف</button>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    `;

    showModal(html, { narrow: true, modalState: { type: 'starter-plan', planType: state.planType } });
  }

  function openGlossaryModal(selectedId = null) {
    closeCart();
    const ing = selectedId ? INGREDIENT_GLOSSARY.find(x => x.id === selectedId) : null;

    if (ing) {
      const matched = state.products.filter(p => detectProductIngredients(p).some(x => x.id === ing.id));
      const starterType = ing.id === 'retinol' ? 'retinol' : (ing.id === 'vitc' || ing.id === 'txa' ? 'vitc' : (ing.id === 'teatree' ? 'exfoliant' : ''));

      const html = `
        <div class="quiz-body">
          <button type="button" class="btn btn-ghost" style="padding:6px 12px;font-size:12.5px;margin-bottom:10px" data-action="open-glossary">
            → كل المكوّنات في القاموس
          </button>
          <h2>${ing.emoji} ${escapeHtml(ing.nameAr)} <span style="font-size:15px;color:var(--ink-muted);font-weight:500">(${escapeHtml(ing.nameEn)})</span></h2>

          <div class="glossary-fact-grid">
            <div class="glossary-fact">
              <strong>✨ بيعمل إيه؟</strong>
              ${escapeHtml(ing.whatItDoes)}
            </div>
            <div class="glossary-fact">
              <strong>👩 يناسب مين؟</strong>
              ${escapeHtml(ing.suitableFor)}
            </div>
            <div class="glossary-fact">
              <strong>⏰ يتحط إمتى؟</strong>
              ${escapeHtml(ing.whenToUse)}
            </div>
            <div class="glossary-fact">
              <strong>⚠️ نصيحة وتنبيه مهم</strong>
              ${escapeHtml(ing.warning)}
            </div>
          </div>

          <div class="routine-summary-actions" style="margin-bottom:14px">
            ${matched.length ? `
              <button type="button" class="btn btn-primary" data-action="filter-ingredient" data-query="${escapeHtml(ing.searchTerm)}">
                عرض كل المنتجات في المتجر (${matched.length})
              </button>
            ` : ''}
            ${starterType ? `
              <button type="button" class="btn btn-secondary" data-action="open-starter-plan" data-type="${starterType}">
                ${CAL_JAN14_ICON} خطة بداية 14/28 يوم
              </button>
            ` : ''}
          </div>

          ${matched.length ? `
            <div class="related-block" style="padding:14px 0 0;border-top:1px solid var(--border-hairline)">
              <h3>منتجات كوتيلا اللي فيها ${escapeHtml(ing.nameAr)}</h3>
              <div class="related-list">
                ${matched.slice(0, 6).map(x => `
                  <div class="related-item">
                    <img src="${escapeHtml(x.image)}" alt="${escapeHtml(x.name)}" data-action="open-product" data-id="${escapeHtml(x.id)}">
                    <div class="related-item-info">
                      <div class="routine-step-label">${escapeHtml(x.short_ar)}</div>
                      <div class="related-item-name" data-action="open-product" data-id="${escapeHtml(x.id)}">${escapeHtml(x.name)}</div>
                      <div class="related-item-price">${escapeHtml(x.price_text)}</div>
                    </div>
                    <button type="button" class="mini-add" data-action="cart-add" data-id="${escapeHtml(x.id)}">ضيف</button>
                  </div>
                `).join('')}
              </div>
            </div>
          ` : '<p style="font-size:13.5px;color:var(--ink-secondary)">لا توجد منتجات متاحة حالياً بهذا المكوّن.</p>'}
        </div>
      `;
      showModal(html, { narrow: true, modalState: { type: 'glossary', id: ing.id } });
      return;
    }

    const html = `
      <div class="quiz-body">
        <h2>📖 قاموس المكوّنات العربي</h2>
        <p class="quiz-lead">اضغطي على أي مكوّن عشان تعرفي بيعمل إيه، يناسب مين، يتحط إمتى، وتشوفي منتجات كوتيلا اللي فيها المكوّن ده.</p>
        <div class="glossary-grid">
          ${INGREDIENT_GLOSSARY.map(item => {
            const count = state.products.filter(p => detectProductIngredients(p).some(x => x.id === item.id)).length;
            return `
              <button type="button" class="glossary-card" data-action="open-glossary" data-id="${escapeHtml(item.id)}">
                <span style="font-size:20px">${item.emoji}</span>
                <strong>${escapeHtml(item.nameAr)}</strong>
                <small>${escapeHtml(item.nameEn)}</small>
                <small style="color:var(--accent-rose-deep);font-weight:700">${count} منتج في كوتيلا</small>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    `;
    showModal(html, { narrow: false, modalState: { type: 'glossary', id: null } });
  }

  function parseSizeMetric(p) {
    const src = normalizeText(`${p.size || ''} ${p.name || ''}`);
    const match = src.match(/(\d+(?:\.\d+)?)\s*(ml|مللي|ملي|مل|g|gm|جم|جرام|غرام|kg|كجم|l|لتر|قرص|اقراص)(?![a-z\u0621-\u064A])/i);
    if (!match) return null;
    let amount = parseFloat(match[1]);
    const rawUnit = match[2].toLowerCase();
    if (!amount || amount <= 0) return null;

    if (rawUnit === 'قرص' || rawUnit === 'اقراص') {
      const perTab = p.price / amount;
      const perTabText = `${perTab < 10 ? perTab.toFixed(1) : Math.round(perTab)} ج.م / قرص`;
      return { amount, unit: 'قرص', per10: perTab, label: perTabText };
    }

    let unit = 'مل';
    if (rawUnit === 'l' || rawUnit === 'لتر') {
      amount *= 1000;
      unit = 'مل';
    } else if (rawUnit === 'kg' || rawUnit === 'كجم') {
      amount *= 1000;
      unit = 'جم';
    } else if (/g|gm|جم|جرام|غرام/.test(rawUnit)) {
      unit = 'جم';
    }

    const per10 = (p.price / amount) * 10;
    const per10Text = `${per10 < 10 ? per10.toFixed(1) : Math.round(per10)} ج.م / 10 ${unit}`;
    return { amount, unit, per10, label: per10Text };
  }

  function inferUsageTime(p) {
    if (p.section_id === 'sunscreen') return 'صباحاً يومياً (قبل الشمس بـ 15 دقيقة)';
    if (/retinal|retinol|night|wrapping|ليلي|ريتينال|ريتينول/.test(p._haystack)) return 'مساءً فقط (مع واقي شمس صباحاً)';
    if (/vitamin c|vita c|فيتامين سي/.test(p._haystack) && p.section_id !== 'cleansers') return 'صباحاً قبل واقي الشمس (أو مساءً منفصل)';
    if (p.section_id === 'shampoos' || p.section_id === 'bodyscrubs' || p.section_id === 'shaving') return 'أثناء الاستحمام';
    if (p.section_id === 'hairoils') return 'على أطراف الشعر بعد الغسيل أو كحمام زيت قبل الشامبو';
    if (p.section_id === 'perfumes') {
      if (/hair perfume|للشعر/.test(p._haystack)) return 'على الشعر الجاف أو الرطب من مسافة 20–30 سم';
      if (/body mist|بادي ميست/.test(p._haystack)) return 'يُرش على الجسم بعد الاستحمام أو طوال اليوم (خالٍ من الكحول)';
      if (/eau de parfum|برفيوم/.test(p._haystack)) return 'على أماكن النبض والملابس يومياً وللمناسبات الخاصة';
      return 'بعد الاستحمام وعلى أماكن النبض طوال اليوم';
    }
    if (p.section_id === 'masks' || p.section_id === 'footmasks') return '1–2 مرة أسبوعياً';
    if (p.section_id === 'tonics' && p.id !== 'procsin-tea-tree-tonic') return '1–2 مرة يومياً على فروة الرأس';
    return 'صباحاً أو مساءً حسب روتينك';
  }

  function toggleCompare(productId) {
    const p = state.productMap.get(productId);
    if (!p) return;

    const idx = state.compare.indexOf(productId);
    if (idx !== -1) {
      state.compare.splice(idx, 1);
      showToast('تمت الإزالة من المقارنة');
    } else {
      if (state.compare.length >= 3) {
        showToast('يمكنك مقارنة 3 منتجات كحد أقصى — شيل منتج الأول');
        return;
      }
      state.compare.push(productId);
      showToast(state.compare.length >= 2 ? `تمت الإضافة للمقارنة (${state.compare.length}/3) — اضغطي "قارن الآن"` : 'اختاري منتج تاني للمقارنة (1/3)');
    }

    refreshCardState(productId);
    renderCompareTray();

    if (state.activeModal?.type === 'product' && state.activeModal.id === productId) {
      openProductModal(productId, { pushUrl: false });
    } else if (state.activeModal?.type === 'compare') {
      if (state.compare.length >= 2) openCompareModal();
      else closeModal();
    } else if (state.activeModal?.type === 'cosmetic-hub') {
      refreshCosmeticGridOnly();
    } else if (state.activeModal?.type === 'nutrition-hub') {
      openNutritionHub();
    }
  }

  function renderCompareTray() {
    if (!dom.compareTray) return;
    const items = state.compare.map(id => state.productMap.get(id)).filter(Boolean);
    if (!items.length) {
      dom.compareTray.classList.remove('visible');
      dom.compareTray.setAttribute('aria-hidden', 'true');
      dom.compareTray.innerHTML = '';
      return;
    }

    dom.compareTray.classList.add('visible');
    dom.compareTray.setAttribute('aria-hidden', 'false');
    dom.compareTray.innerHTML = `
      <div class="compare-tray-thumbs">
        ${items.map(p => `
          <div class="compare-tray-item" title="${escapeHtml(p.name)}">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}">
            <button type="button" class="compare-tray-remove" data-action="toggle-compare" data-id="${escapeHtml(p.id)}" aria-label="إزالة من المقارنة">×</button>
          </div>
        `).join('')}
      </div>
      <span class="compare-tray-text">${items.length}/3 للمقارنة</span>
      <button type="button" class="compare-tray-go" data-action="open-compare" ${items.length < 2 ? 'disabled' : ''}>
        قارن الآن
      </button>
      <button type="button" class="compare-tray-clear" data-action="clear-compare">مسح</button>
    `;
  }

  function openCompareModal(customIds = null) {
    closeCart();
    const ids = Array.isArray(customIds) && customIds.length >= 2 ? customIds.slice(0, 3) : state.compare;
    const items = ids.map(id => state.productMap.get(id)).filter(Boolean);
    if (items.length < 2) {
      showToast('اختاري منتجين على الأقل عشان تقارني بينهم');
      return;
    }

    const prices = items.map(p => p.price);
    const minPrice = Math.min(...prices);
    const hasPriceDiff = Math.max(...prices) > minPrice;

    const metrics = items.map(p => parseSizeMetric(p));
    const validMetrics = metrics.filter(Boolean);
    const sameUnit = validMetrics.length >= 2 && new Set(validMetrics.map(m => m.unit)).size === 1;
    const minPer10 = sameUnit ? Math.min(...validMetrics.map(m => m.per10)) : null;

    const html = `
      <div class="compare-modal-body">
        <h2 style="font-size:21px;margin-bottom:4px">⇄ مقارنة بين ${items.length} منتجات</h2>
        <p style="font-size:13.5px;color:var(--ink-secondary)">قارني الوظيفة والسعر وسعر الـ 10 مل/جم والمكوّنات عشان تختاري الأنسب ليكي بثقة.</p>

        <div class="compare-scroll">
          <table class="compare-table">
            <thead>
              <tr>
                <th>وجه المقارنة</th>
                ${items.map(p => `
                  <th class="compare-head-cell">
                    <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" data-action="open-product" data-id="${escapeHtml(p.id)}">
                    <div class="compare-head-name" data-action="open-product" data-id="${escapeHtml(p.id)}">${escapeHtml(p.name)}</div>
                    <button type="button" class="cart-clear-link" data-action="toggle-compare" data-id="${escapeHtml(p.id)}">إزالة ×</button>
                  </th>
                `).join('')}
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>الوظيفة</td>
                ${items.map(p => `<td><strong>${escapeHtml(p.short_ar)}</strong></td>`).join('')}
              </tr>
              <tr>
                <td>السعر</td>
                ${items.map(p => `
                  <td>
                    <strong style="font-size:16px">${escapeHtml(p.price_text)}</strong>
                    ${hasPriceDiff && p.price === minPrice ? '<br><span class="best-value-pill">الأوفر سعراً</span>' : ''}
                  </td>
                `).join('')}
              </tr>
              <tr>
                <td>الحجم وسعر الكمية</td>
                ${items.map((p, i) => {
                  const m = metrics[i];
                  const isBestUnit = sameUnit && m && Math.abs(m.per10 - minPer10) < 0.05;
                  return `
                    <td>
                      <div>${p.size ? escapeHtml(p.size) : 'غير محدد'}</div>
                      ${m ? `<div style="font-size:12px;color:var(--ink-secondary);margin-top:2px">${escapeHtml(m.label)}</div>` : ''}
                      ${isBestUnit ? '<span class="best-value-pill">أفضل قيمة للكمية</span>' : ''}
                    </td>
                  `;
                }).join('')}
              </tr>
              <tr>
                <td>يناسب مين؟</td>
                ${items.map(p => `<td>${escapeHtml(p.suitable_for)}</td>`).join('')}
              </tr>
              <tr>
                <td>أهم المكوّنات</td>
                ${items.map(p => {
                  const ings = detectProductIngredients(p);
                  if (!ings.length) return `<td style="color:var(--ink-muted)">تركيبة ${escapeHtml(p.section)}</td>`;
                  return `
                    <td>
                      <div class="ingredient-chips" style="margin:0">
                        ${ings.map(ing => `<button type="button" class="ingredient-pill" data-action="open-glossary" data-id="${escapeHtml(ing.id)}">${ing.emoji} ${escapeHtml(ing.nameAr)}</button>`).join('')}
                      </div>
                    </td>
                  `;
                }).join('')}
              </tr>
              <tr>
                <td>وقت الاستخدام</td>
                ${items.map(p => `<td>${escapeHtml(inferUsageTime(p))}</td>`).join('')}
              </tr>
              <tr>
                <td>الاختيار</td>
                ${items.map(p => {
                  const qty = state.cart[p.id] || 0;
                  return `
                    <td>
                      <button type="button" class="btn btn-primary" style="width:100%;padding:8px 12px;font-size:13px" data-action="cart-add" data-id="${escapeHtml(p.id)}">
                        ${qty > 0 ? `في السلة (${qty}) +` : 'ضيف للسلة +'}
                      </button>
                    </td>
                  `;
                }).join('')}
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `;

    showModal(html, { narrow: false, modalState: { type: 'compare' } });
  }

  function buildConsultMessage() {
    const c = state.consult;
    const lines = [
      'أهلاً، عندي استشارة قبل الشراء من متجر Kutila ✨',
      '',
      `• المجال: ${c.area}`,
      `• النوع: ${c.type}`,
      `• المشكلة الأساسية: ${c.concern}`,
      `• الميزانية التقريبية: ${c.budget}`
    ];
    if (c.note && c.note.trim()) {
      lines.push(`• ملاحظة / منتج مهتمة بيه: ${c.note.trim()}`);
    }
    lines.push('', 'ممكن ترشحولي الأنسب ليا؟');
    return lines.join('\n');
  }

  function openConsultModal(prefillProductId = null, { fromCart = false } = {}) {
    closeCart();
    if (prefillProductId && state.productMap.has(prefillProductId)) {
      const p = state.productMap.get(prefillProductId);
      if (QUICK_GROUPS.hair.sections.includes(p.section_id)) state.consult.area = 'الشعر';
      else if (QUICK_GROUPS.body.sections.includes(p.section_id) || QUICK_GROUPS.foot.sections.includes(p.section_id)) state.consult.area = 'الجسم والقدمين';
      else state.consult.area = 'البشرة';
      const opts = CONSULT_OPTIONS[state.consult.area];
      if (!opts.types.includes(state.consult.type)) state.consult.type = opts.types[0];
      if (!opts.concerns.includes(state.consult.concern)) state.consult.concern = opts.concerns[0];
      state.consult.note = `مهتمة بـ ${p.name}`;
    } else if (fromCart) {
      const cartItems = getCartItems();
      if (cartItems.length) {
        state.consult.note = `محتويات السلة: ${cartItems.map(x => x.product.name.split(/[،,]/)[0]).join(' + ')}`;
      }
    }

    const c = state.consult;
    const areaOpts = CONSULT_OPTIONS[c.area] || CONSULT_OPTIONS['البشرة'];
    const budgets = ['لحد 500 ج.م', 'لحد 1000 ج.م', 'لحد 1500 ج.م', 'ميزانية مفتوحة'];
    const previewMsg = buildConsultMessage();

    const html = `
      <div class="quiz-body">
        <h2>💬 اسألي قبل ما تشتري</h2>
        <p class="quiz-lead">اختاري تفاصيلك في ثواني وهنجهّزلك رسالة واتساب مرتبة عشان نرشحلك الصح من أول مرة.</p>

        <div class="quiz-group">
          <span class="quiz-group-title">1. بتسألي عن إيه؟</span>
          <div class="choice-grid">
            ${Object.keys(CONSULT_OPTIONS).map(area => `
              <button type="button" class="choice-btn ${c.area === area ? 'selected' : ''}" data-action="consult-pick" data-field="area" data-val="${escapeHtml(area)}">${escapeHtml(area)}</button>
            `).join('')}
          </div>
        </div>

        <div class="quiz-group">
          <span class="quiz-group-title">2. النوع إيه؟</span>
          <div class="choice-grid">
            ${areaOpts.types.map(t => `
              <button type="button" class="choice-btn ${c.type === t ? 'selected' : ''}" data-action="consult-pick" data-field="type" data-val="${escapeHtml(t)}">${escapeHtml(t)}</button>
            `).join('')}
          </div>
        </div>

        <div class="quiz-group">
          <span class="quiz-group-title">3. المشكلة أو الهدف الأساسي؟</span>
          <div class="choice-grid">
            ${areaOpts.concerns.map(item => `
              <button type="button" class="choice-btn ${c.concern === item ? 'selected' : ''}" data-action="consult-pick" data-field="concern" data-val="${escapeHtml(item)}">${escapeHtml(item)}</button>
            `).join('')}
          </div>
        </div>

        <div class="quiz-group">
          <span class="quiz-group-title">4. الميزانية التقريبية؟</span>
          <div class="choice-grid">
            ${budgets.map(b => `
              <button type="button" class="choice-btn ${c.budget === b ? 'selected' : ''}" data-action="consult-pick" data-field="budget" data-val="${escapeHtml(b)}">${escapeHtml(b)}</button>
            `).join('')}
          </div>
        </div>

        <div class="quiz-group">
          <label class="quiz-group-title" for="consultNoteInput">5. ملاحظة إضافية أو اسم منتج (اختياري)</label>
          <input id="consultNoteInput" type="text" value="${escapeHtml(c.note)}" placeholder="مثلاً: حامل/مرضعة، أو بسأل عن سيرم معين..." style="width:100%;height:42px;padding:0 14px;border-radius:var(--radius-sm);border:1px solid var(--border-strong);background:var(--bg-surface);font-size:14px">
        </div>

        <div class="usage-box" style="margin-bottom:14px">
          <strong>معاينة رسالة الواتساب المرتبة:</strong>
          <pre id="consultPreview" style="white-space:pre-wrap;font-family:inherit;font-size:12.5px;margin:4px 0 0;color:var(--ink-secondary)">${escapeHtml(previewMsg)}</pre>
        </div>

        <button type="button" class="btn btn-whatsapp" style="width:100%;padding:13px 20px;font-size:15px" data-action="send-consult">
          إرسال الاستشارة على واتساب 💬
        </button>
      </div>
    `;

    showModal(html, { narrow: true, modalState: { type: 'consult' } });
  }

  function buildRoutineShareUrl(entries) {
    const clean = entries
      .filter(e => state.productMap.has(e.id) && e.qty > 0)
      .map(e => `${e.id}:${e.qty}`);
    const url = new URL(window.location.href);
    url.search = '';
    url.hash = '';
    url.searchParams.set('routine', clean.join(','));
    return url.toString();
  }

  function parseRoutineParam(raw) {
    if (!raw) return [];
    const seen = new Map();
    for (const part of raw.split(',')) {
      const [idPart, qtyPart] = part.trim().split(':');
      if (!idPart || !state.productMap.has(idPart)) continue;
      const qty = Math.min(20, Math.max(1, parseInt(qtyPart || '1', 10) || 1));
      seen.set(idPart, (seen.get(idPart) || 0) + qty);
    }
    return [...seen.entries()].map(([id, qty]) => ({ id, qty }));
  }

  async function shareRoutineEntries(entries) {
    if (!entries.length) {
      showToast('مفيش منتجات لمشاركتها حالياً');
      return;
    }
    const shareUrl = buildRoutineShareUrl(entries);
    await copyText(shareUrl, 'تم نسخ رابط الروتين ✓ ابعتيه لصاحبتك وهتفتحلها نفس المنتجات');
  }

  function openSharedRoutineModal(entries) {
    const valid = entries.filter(e => state.productMap.has(e.id));
    if (!valid.length) return;
    const total = valid.reduce((sum, e) => sum + state.productMap.get(e.id).price * e.qty, 0);
    const freeNote = total >= CONFIG.freeShippingThreshold
      ? '🎉 مؤهل للشحن المجاني'
      : `فاضلك ${formatMoney(CONFIG.freeShippingThreshold - total)} للشحن المجاني`;
    const serialized = valid.map(e => `${e.id}:${e.qty}`).join(',');

    const html = `
      <div class="quiz-body">
        <h2>🔗 روتين مُشارك من متجر Kutila</h2>
        <p class="quiz-lead">صاحبتك بعتتلك الروتين ده — تقدري تشوفي تفاصيل كل منتج أو تضيفي الروتين كله للسلة بضغطة واحدة.</p>

        <div class="routine-results" style="border-top:0;padding-top:0;margin-top:0">
          <div class="routine-summary">
            <div>
              <strong>إجمالي الروتين (${valid.length} منتجات): ${formatMoney(total)}</strong>
              <div style="font-size:12.5px;color:var(--ink-secondary)">${freeNote}</div>
            </div>
            <div class="routine-summary-actions">
              <button type="button" class="btn btn-primary" data-action="apply-shared-routine" data-entries="${escapeHtml(serialized)}">
                ضيف الروتين كله للسلة
              </button>
              <button type="button" class="btn btn-secondary" data-action="share-routine" data-entries="${escapeHtml(serialized)}">
                🔗 نسخ الرابط
              </button>
            </div>
          </div>

          ${valid.map(({ id, qty }) => {
            const p = state.productMap.get(id);
            return `
              <div class="routine-card">
                <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" data-action="open-product" data-id="${escapeHtml(p.id)}">
                <div>
                  <div class="routine-step-label">${escapeHtml(p.short_ar)}${qty > 1 ? ` · الكمية: ${qty}` : ''}</div>
                  <div class="related-item-name" data-action="open-product" data-id="${escapeHtml(p.id)}">${escapeHtml(p.name)}</div>
                  <div class="related-item-price">${escapeHtml(p.price_text)}</div>
                </div>
                <button type="button" class="mini-add" data-action="cart-add" data-id="${escapeHtml(p.id)}">ضيف +</button>
              </div>
            `;
          }).join('')}
        </div>
      </div>
    `;

    showModal(html, { narrow: true, modalState: { type: 'shared-routine' } });
  }

  /* ========================================================================
     Feature 9 & 10: Cosmetic Hub & Nutrition Hub
     ======================================================================== */

  function getCosmeticProducts() {
    const cosmeticSections = new Set(QUICK_GROUPS.cosmetic.sections);
    return state.products.filter(p =>
      cosmeticSections.has(p.section_id) ||
      /tone-up|بديل للفاونديشن|بديل فاونديشن/.test(p._haystack)
    );
  }

  const COSMETIC_SUBFILTERS = [
    { id: 'all', label: 'الكل', match: () => true },
    { id: 'eyes', label: '👁️ عيون ورموش', match: p => /mascara|eyeliner|ماسكرا|ايلاينر|كحل|رموش|عيون/.test(p._haystack) },
    { id: 'brows', label: '✨ حواجب', match: p => /brow|حواجب/.test(p._haystack) },
    { id: 'lips_cheeks', label: '🌸 خدود وشفايف', match: p => /tint|cheek|lip|dreambeam|stix|مورد|خدود|شفايف|شفاه|بلاشر|روج|جلوس/.test(p._haystack) },
    { id: 'face', label: '💫 وجه وتغطية', match: p => /bb creme|tone-up|foundation|concealer|powder|primer|بي بي|تون اب|تغطيه|فاونديشن|بودر|كونسيلر/.test(p._haystack) },
    { id: 'perfumes', label: '🌺 عطور ومسك وميست', match: p => p.section_id === 'perfumes' || /perfume|musk|عطر|مسك|ميست|معطر/.test(p._haystack) },
    { id: 'styling', label: '🎀 تصفيف وإطلالة', match: p => p.section_id === 'hairstyling' }
  ];

  function getFilteredCosmeticList() {
    const all = getCosmeticProducts();
    const filterObj = COSMETIC_SUBFILTERS.find(f => f.id === state.cosmeticHub.filter) || COSMETIC_SUBFILTERS[0];
    const normQ = normalizeText(expandQ(normalizeText(state.cosmeticHub.query || '')));
    const terms = normQ ? normQ.split(/\s+/).filter(Boolean) : [];

    const list = all.filter(p => {
      if (!filterObj.match(p)) return false;
      if (terms.length && !terms.some(t => p._haystack.includes(t))) return false;
      return true;
    });

    if (state.cosmeticHub.sort === 'price_asc') {
      list.sort((a, b) => a.price - b.price || a._index - b._index);
    } else if (state.cosmeticHub.sort === 'price_desc') {
      list.sort((a, b) => b.price - a.price || a._index - b._index);
    }
    return list;
  }

  function renderCosmeticGridHtml(list) {
    if (!list.length) {
      return `
        <div class="empty-state" style="padding:28px 16px;margin:10px 0">
          <h3>مفيش منتجات تجميلية مطابقة للبحث ده</h3>
          <p>جرّبي تمسحي كلمة البحث أو اختاري «الكل» لعرض كل المنتجات التجميلية.</p>
          <button type="button" class="btn btn-secondary" data-action="cosmetic-filter" data-val="all">عرض كل التجميلية</button>
        </div>
      `;
    }

    return `
      <div class="hub-grid">
        ${list.map(p => {
          const qty = state.cart[p.id] || 0;
          const isCompared = state.compare.includes(p.id);
          return `
            <div class="hub-card">
              <img class="hub-card-img" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" data-action="open-product" data-id="${escapeHtml(p.id)}">
              <div class="hub-card-body">
                <div class="routine-step-label">${escapeHtml(p.section)}${p.size ? ` · ${escapeHtml(p.size)}` : ''}</div>
                <div class="hub-card-name" data-action="open-product" data-id="${escapeHtml(p.id)}">${escapeHtml(p.name)}</div>
                <div class="hub-card-sub">${escapeHtml(p.short_ar)}</div>
                <div class="hub-card-foot">
                  <strong style="font-size:14.5px;color:var(--accent-rose-deep)">${escapeHtml(p.price_text)}</strong>
                  <div class="hub-card-actions">
                    <button type="button" class="hub-mini-compare ${isCompared ? 'active' : ''}" data-action="toggle-compare" data-id="${escapeHtml(p.id)}">
                      ${isCompared ? '✓ مقارنة' : 'قارن ⇄'}
                    </button>
                    <button type="button" class="mini-add" data-action="cart-add" data-id="${escapeHtml(p.id)}">
                      ${qty > 0 ? `في السلة (${qty}) +` : 'ضيف +'}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  function refreshCosmeticGridOnly() {
    const wrap = document.getElementById('cosmeticGridWrap');
    const countEl = document.getElementById('cosmeticCountText');
    if (!wrap) return;
    const list = getFilteredCosmeticList();
    wrap.innerHTML = renderCosmeticGridHtml(list);
    if (countEl) countEl.textContent = `المعروض حالياً: ${list.length} منتج تجميلي`;
  }

  function openCosmeticHub() {
    closeCart();
    const allCosmetics = getCosmeticProducts();
    const availableFilters = COSMETIC_SUBFILTERS.filter(f => f.id === 'all' || allCosmetics.some(p => f.match(p)));
    const list = getFilteredCosmeticList();

    const html = `
      <div class="quiz-body">
        <h2>💄 منتجات تجميلية — اختاري على ذوقك</h2>
        <p class="quiz-lead">كل المنتجات التجميلية في كوتيلا بمكان واحد (ميك أب، عطور وميست، تصفيف وإطلالة) بكل الأنواع والأسعار — وأي منتج تجميلي جديد بيظهر هنا تلقائياً.</p>

        <div class="choice-grid" style="margin-bottom:8px">
          ${availableFilters.map(f => {
            const cnt = f.id === 'all' ? allCosmetics.length : allCosmetics.filter(p => f.match(p)).length;
            return `
              <button type="button" class="choice-btn ${state.cosmeticHub.filter === f.id ? 'selected' : ''}" data-action="cosmetic-filter" data-val="${escapeHtml(f.id)}">
                ${escapeHtml(f.label)} (${cnt})
              </button>
            `;
          }).join('')}
        </div>

        <div class="hub-toolbar">
          <input id="cosmeticSearchInput" class="hub-search" type="search" value="${escapeHtml(state.cosmeticHub.query)}" placeholder="ابحثي داخل التجميلية (ماسكرا، تنت، عطر، حواجب...)" autocomplete="off">
          <select id="cosmeticSortSelect" class="hub-sort" aria-label="ترتيب المنتجات التجميلية">
            <option value="default" ${state.cosmeticHub.sort === 'default' ? 'selected' : ''}>الترتيب الافتراضي</option>
            <option value="price_asc" ${state.cosmeticHub.sort === 'price_asc' ? 'selected' : ''}>الأقل سعراً أولاً</option>
            <option value="price_desc" ${state.cosmeticHub.sort === 'price_desc' ? 'selected' : ''}>الأعلى سعراً أولاً</option>
          </select>
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:12.5px;color:var(--ink-secondary)">
          <span id="cosmeticCountText">المعروض حالياً: ${list.length} منتج تجميلي</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-ghost" style="padding:6px 12px;font-size:12.5px" data-action="browse-group" data-group="cosmetic">عرض في صفحة المتجر ←</button>
            <button type="button" class="btn btn-secondary" style="padding:6px 12px;font-size:12.5px" data-action="open-consult-area" data-area="التجميلية">💬 مش عارفة تختاري؟ اسألينا</button>
          </div>
        </div>

        <div id="cosmeticGridWrap">
          ${renderCosmeticGridHtml(list)}
        </div>
      </div>
    `;

    showModal(html, { narrow: false, modalState: { type: 'cosmetic-hub' } });
  }

  function getNutritionProducts() {
    const nutritionSections = new Set(QUICK_GROUPS.nutrition.sections);
    return state.products.filter(p => nutritionSections.has(p.section_id));
  }

  function getNutritionInfo(p) {
    if (p.nutrition && p.nutrition.goal) {
      return p.nutrition;
    }
    const isBeverage = p.section_id === 'beverages';
    const isDiet = /sweetener|sussstoff|دايت|تحليه/.test(p._haystack);
    const tags = [];
    if (isBeverage) tags.push('beverages');
    if (isDiet) tags.push('diet');
    if (/vitc|vitamin c|فيتامين سي|zink|زنك|مناعه|multivitamin/.test(p._haystack)) tags.push('immunity');
    if (/b12|eisen|حديد|طاقه|ارهاق|magnesium|ماغنسيوم/.test(p._haystack)) tags.push('energy');
    if (/calcium|كالسيوم|d3|عظام|عضلات|magnesium/.test(p._haystack)) tags.push('bones');

    return {
      goal: p.short_ar || p.suitable_for || 'دعم الاحتياج الغذائي اليومي.',
      dosage: p.usage || 'اتبع الجرعة الموضّحة على العبوة يومياً مع كمية كافية من الماء.',
      warning: isBeverage
        ? 'يُحفظ في مكان جاف وبارد؛ راجعي المكوّنات لو لديكِ حساسية من الألبان أو الكافيين.'
        : 'لا تتجاوزي الجرعة اليومية الموصى بها، ويُحفظ بعيداً عن الأطفال. يُستشار الطبيب في حالة الحمل أو الرضاعة أو الأمراض المزمنة.',
      tags
    };
  }

  function openNutritionHub() {
    closeCart();
    const allItems = getNutritionProducts();
    const goalTabs = [
      { id: 'all', label: 'الكل' },
      { id: 'immunity', label: '🛡️ مناعة ونضارة' },
      { id: 'energy', label: '⚡ طاقة وإرهاق' },
      { id: 'bones', label: '🦴 عظام وعضلات' },
      { id: 'diet', label: '🍬 دايت بدون سكر' },
      { id: 'beverages', label: '☕ مشروبات' }
    ];

    const activeFilter = state.nutritionHub.filter || 'all';
    const filtered = activeFilter === 'all'
      ? allItems
      : allItems.filter(p => (getNutritionInfo(p).tags || []).includes(activeFilter));

    const html = `
      <div class="quiz-body">
        <h2>🍹 منتجات غذائية — فيتامينات ومشروبات ودايت</h2>
        <p class="quiz-lead">دليل واضح لكل المكملات الفوارة والفيتامينات وسكر الدايت والمشروبات في كوتيلا: <strong>الهدف</strong>، <strong>الجرعة الصحيحة</strong>، و<strong>التحذيرات</strong> في مكان واحد.</p>

        <div class="nutrition-disclaimer">
          ℹ️ <strong>ملاحظة صحية مهمة:</strong> المكملات الغذائية داعمة لنمط الحياة الصحي ولا تغني عن التغذية المتوازنة أو استشارة الطبيب خصوصاً في حالة الحمل أو الرضاعة أو تناول أدوية مزمنة.
        </div>

        <div class="choice-grid" style="margin-bottom:10px">
          ${goalTabs.map(t => {
            const cnt = t.id === 'all'
              ? allItems.length
              : allItems.filter(p => (getNutritionInfo(p).tags || []).includes(t.id)).length;
            if (t.id !== 'all' && cnt === 0) return '';
            return `
              <button type="button" class="choice-btn ${activeFilter === t.id ? 'selected' : ''}" data-action="nutrition-filter" data-val="${escapeHtml(t.id)}">
                ${escapeHtml(t.label)} (${cnt})
              </button>
            `;
          }).join('')}
        </div>

        <div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:8px;font-size:12.5px;color:var(--ink-secondary)">
          <span>المعروض حالياً: ${filtered.length} منتج غذائي</span>
          <div style="display:flex;gap:8px;flex-wrap:wrap">
            <button type="button" class="btn btn-ghost" style="padding:6px 12px;font-size:12.5px" data-action="browse-group" data-group="nutrition">عرض في صفحة المتجر ←</button>
            <button type="button" class="btn btn-secondary" style="padding:6px 12px;font-size:12.5px" data-action="open-consult-area" data-area="الغذائية والفيتامينات">💬 اسألي عن الأنسب ليكي</button>
          </div>
        </div>

        <div class="nutrition-list">
          ${filtered.map(p => {
            const info = getNutritionInfo(p);
            const qty = state.cart[p.id] || 0;
            const isCompared = state.compare.includes(p.id);
            const metric = parseSizeMetric(p);
            return `
              <article class="nutrition-card">
                <div class="nutrition-card-head">
                  <img class="hub-card-img" src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" data-action="open-product" data-id="${escapeHtml(p.id)}">
                  <div class="hub-card-body">
                    <div class="routine-step-label">${escapeHtml(p.section)}${p.size ? ` · ${escapeHtml(p.size)}` : ''}${metric ? ` · ${escapeHtml(metric.label)}` : ''}</div>
                    <div class="hub-card-name" data-action="open-product" data-id="${escapeHtml(p.id)}">${escapeHtml(p.name)}</div>
                    <div class="hub-card-foot" style="margin-top:4px">
                      <strong style="font-size:15px;color:var(--accent-rose-deep)">${escapeHtml(p.price_text)}</strong>
                      <div class="hub-card-actions">
                        <button type="button" class="hub-mini-compare ${isCompared ? 'active' : ''}" data-action="toggle-compare" data-id="${escapeHtml(p.id)}">
                          ${isCompared ? '✓ مقارنة' : 'قارن ⇄'}
                        </button>
                        <button type="button" class="mini-add" data-action="cart-add" data-id="${escapeHtml(p.id)}">
                          ${qty > 0 ? `في السلة (${qty}) +` : 'ضيف +'}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div class="nutrition-facts">
                  <div class="nutrition-fact">
                    <strong>🎯 الهدف</strong>
                    ${escapeHtml(info.goal)}
                  </div>
                  <div class="nutrition-fact">
                    <strong>🥤 الجرعة وطريقة الاستخدام</strong>
                    ${escapeHtml(info.dosage)}
                  </div>
                  <div class="nutrition-fact warn">
                    <strong>⚠️ التحذيرات</strong>
                    ${escapeHtml(info.warning)}
                  </div>
                </div>
              </article>
            `;
          }).join('')}
        </div>
      </div>
    `;

    showModal(html, { narrow: false, modalState: { type: 'nutrition-hub' } });
  }

  function openProductModal(productId, { pushUrl = true } = {}) {
    const p = state.productMap.get(productId);
    if (!p) return;

    if (pushUrl) {
      const url = new URL(window.location.href);
      url.searchParams.delete('routine');
      url.searchParams.set('product', p.id);
      window.history.replaceState({}, '', url.pathname + '?' + url.searchParams.toString());
    }

    const qty = state.cart[p.id] || 0;
    const isSaved = state.wishlist.has(p.id);
    const isCompared = state.compare.includes(p.id);
    const related = getComplementaryProducts(p);
    const gallery = Array.isArray(p.gallery) && p.gallery.length > 1 ? p.gallery : [p.image];
    const ingredients = detectProductIngredients(p);
    const starterPlanType = detectStarterPlanType(p);
    const sizeMetric = parseSizeMetric(p);
    const isNutritionProduct = QUICK_GROUPS.nutrition.sections.includes(p.section_id);
    const nutritionInfo = isNutritionProduct ? getNutritionInfo(p) : null;

    const waAskUrl = `https://wa.me/${CONFIG.waPhone}?text=${encodeURIComponent(`أهلاً، عندي استفسار بخصوص منتج من متجر Kutila:\n${p.name}`)}`;

    const primaryAction = qty > 0
      ? `<div class="card-stepper" style="flex:1 1 160px;height:44px">
          <button type="button" data-action="cart-dec" data-id="${escapeHtml(p.id)}" aria-label="تقليل الكمية">−</button>
          <span>${qty} في السلة</span>
          <button type="button" data-action="cart-inc" data-id="${escapeHtml(p.id)}" aria-label="زيادة الكمية">+</button>
        </div>`
      : `<button type="button" class="btn btn-primary" data-action="cart-add" data-id="${escapeHtml(p.id)}">ضيف للسلة +</button>`;

    const html = `
      <div class="product-detail-layout">
        <div class="product-detail-media">
          <div class="product-detail-stage">
            <img id="detailMainImg" src="${escapeHtml(gallery[0])}" alt="${escapeHtml(p.name)}">
          </div>
          ${gallery.length > 1 ? `
            <div class="detail-thumbs" aria-label="صور إضافية للمنتج">
              ${gallery.map((src, idx) => `
                <button type="button" class="detail-thumb ${idx === 0 ? 'active' : ''}" data-action="switch-gallery" data-src="${escapeHtml(src)}" aria-label="عرض صورة ${idx + 1}">
                  <img src="${escapeHtml(src)}" alt="">
                </button>
              `).join('')}
            </div>
          ` : ''}
        </div>

        <div class="product-detail-info">
          <div class="product-badges">
            <span class="pill-badge">${escapeHtml(p.section)}</span>
            ${p.size ? `<span class="pill-badge">${escapeHtml(p.size)}</span>` : ''}
            ${sizeMetric ? `<span class="pill-badge">${escapeHtml(sizeMetric.label)}</span>` : ''}
          </div>

          <h2>${escapeHtml(p.name)}</h2>
          <p class="detail-subtitle">${escapeHtml(p.short_ar)}</p>

          <div class="product-detail-price">
            <span class="price">${escapeHtml(p.price_text)}</span>
          </div>

          ${ingredients.length ? `
            <div style="font-size:12px;font-weight:700;color:var(--ink-muted);margin-bottom:6px">المكوّنات الفعالة (اضغطي على المكوّن للشرح):</div>
            <div class="ingredient-chips">
              ${ingredients.map(ing => `
                <button type="button" class="ingredient-pill" data-action="open-glossary" data-id="${escapeHtml(ing.id)}">
                  ${ing.emoji} ${escapeHtml(ing.nameAr)}
                </button>
              `).join('')}
            </div>
          ` : ''}

          <p class="product-desc">${escapeHtml(p.description)}</p>

          ${nutritionInfo ? `
            <div class="nutrition-facts" style="grid-template-columns:1fr;margin-bottom:14px">
              <div class="nutrition-fact">
                <strong>🎯 الهدف</strong>
                ${escapeHtml(nutritionInfo.goal)}
              </div>
              <div class="nutrition-fact">
                <strong>🥤 الجرعة وطريقة الاستخدام</strong>
                ${escapeHtml(nutritionInfo.dosage)}
              </div>
              <div class="nutrition-fact warn">
                <strong>⚠️ التحذيرات</strong>
                ${escapeHtml(nutritionInfo.warning)}
              </div>
            </div>
          ` : `
            <div class="usage-box">
              <strong>يناسب مين؟</strong>
              ${escapeHtml(p.suitable_for)}
              <strong style="margin-top:8px">طريقة الاستخدام ونصيحة الأمان</strong>
              ${p.usage ? escapeHtml(p.usage) : 'اتبع التعليمات المكتوبة على العبوة، وجرّب كمية صغيرة الأول لو بشرتك حساسة. لو حصل تهيج وقف الاستخدام واسألنا على واتساب.'}
            </div>
          `}

          ${starterPlanType ? renderStarterPlanHtml(starterPlanType, state.planDays, { productId: p.id }) : ''}

          <div class="detail-actions">
            ${primaryAction}
            <a class="btn btn-whatsapp" href="${escapeHtml(waAskUrl)}" target="_blank" rel="noopener">اسأل على واتساب</a>
          </div>

          <div class="detail-actions" style="margin-bottom:0">
            <button type="button" class="btn btn-secondary" data-action="toggle-compare" data-id="${escapeHtml(p.id)}">
              ${isCompared ? '✓ مضاف للمقارنة' : '⇄ قارن المنتج'}
            </button>
            <button type="button" class="btn btn-secondary" data-action="toggle-wish" data-id="${escapeHtml(p.id)}">
              ${isSaved ? '❤️ في المفضلة' : '🤍 المفضلة'}
            </button>
            <button type="button" class="btn btn-ghost" data-action="open-consult" data-id="${escapeHtml(p.id)}">
              💬 استشارة قبل الشراء
            </button>
            <button type="button" class="btn btn-ghost" data-action="copy-link" data-id="${escapeHtml(p.id)}">
              نسخ الرابط
            </button>
          </div>
        </div>
      </div>

      ${related.length ? `
        <div class="related-block">
          <h3>بيليق معاه (يكمّل روتينك)</h3>
          <div class="related-list">
            ${related.map(x => `
              <div class="related-item">
                <img src="${escapeHtml(x.image)}" alt="${escapeHtml(x.name)}" data-action="open-product" data-id="${escapeHtml(x.id)}">
                <div class="related-item-info">
                  <div class="routine-step-label">${escapeHtml(x.short_ar)}</div>
                  <div class="related-item-name" data-action="open-product" data-id="${escapeHtml(x.id)}">${escapeHtml(x.name)}</div>
                  <div class="related-item-price">${escapeHtml(x.price_text)}</div>
                </div>
                <button type="button" class="mini-add" data-action="cart-add" data-id="${escapeHtml(x.id)}">ضيف</button>
              </div>
            `).join('')}
          </div>
        </div>
      ` : ''}
    `;

    showModal(html, { narrow: false, modalState: { type: 'product', id: p.id } });
  }

  /* ========================================================================
     Smart Skin & Hair Routine Builders (with Budget & Cheaper Swap) + Guides
     ======================================================================== */

  function buildSkinRoutine(skinType, concern, budget, swaps = {}) {
    const skinKeywords = {
      'دهنية': ['oil-free', 'sebum', 'foam', 'lemon', 'calamansi', 'centella', 'light', 'فوم', 'دهني', 'خفيف', 'سنتيلا', 'مسام'],
      'جافة': ['hyaluronic', 'ceramide', 'cream', 'milk', 'panthenol', 'collagen', 'oil', 'هيالورونيك', 'ترطيب', 'جاف', 'كولاجين', 'بانثينول'],
      'مختلطة': ['centella', 'niacinamide', 'vitamin c', 'hyaluronic', 'relief', 'سنتيلا', 'نياسيناميد', 'توازن', 'كل انواع'],
      'حساسة': ['centella', 'cica', 'panthenol', 'relief', 'aloe', 'soothing', 'sensitiv', 'سنتيلا', 'مهدئ', 'بانثينول', 'صبار', 'لطيف', 'حساس']
    }[skinType] || [];

    const concernKeywords = {
      acne: ['centella', 'sebum', 'panthenol', 'charcoal', 'relief', 'foam', 'tea tree', 'zink', 'حبوب', 'شوائب', 'فحم', 'مهدئ', 'مسام', 'زنك'],
      dry: ['hyaluronic', 'ceramide', 'panthenol', 'milk', 'snail', 'aloe', 'collagen', 'ترطيب', 'مرطب', 'جفاف', 'حلزون'],
      dark: ['vitamin c', 'vita c', 'niacinamide', 'txa', 'glutathione', 'radiat', 'glow', 'فيتامين سي', 'اشراق', 'تفتيح', 'نضاره'],
      aging: ['retinal', 'retinol', 'collagen', 'nad', 'spicule', 'q10', 'eye', 'ريتينول', 'ريتينال', 'كولاجين', 'تجاعيد', 'شد']
    }[concern] || [];

    const stepsSpec = [
      { key: 'cleanser', label: 'الخطوة 1 · التنظيف', sections: ['cleansers'] },
      { key: 'serum', label: 'الخطوة 2 · العلاج والسيروم', sections: ['serums'] },
      { key: 'cream', label: 'الخطوة 3 · الترطيب والتقوية', sections: ['skincreams'] },
      { key: 'sunscreen', label: 'الخطوة 4 · الحماية من الشمس', sections: ['sunscreen'] }
    ];

    const scoreProduct = p => {
      let score = 0;
      for (const k of concernKeywords) {
        if (p._haystack.includes(normalizeText(k))) score += 3;
      }
      for (const k of skinKeywords) {
        if (p._haystack.includes(normalizeText(k))) score += 2;
      }
      return score;
    };

    const chosen = [];
    let runningTotal = 0;

    for (const step of stepsSpec) {
      const candidates = state.products
        .filter(p => step.sections.includes(p.section_id) && !(skinType === 'حساسة' && /lemon|calamansi|retinal|retinol/.test(p._haystack)))
        .map(p => ({ p, score: scoreProduct(p) }))
        .sort((a, b) => b.score - a.score || a.p.price - b.p.price);

      const defaultPick = candidates.find(c => runningTotal + c.p.price <= budget);
      if (!defaultPick) continue;

      const swappedId = swaps[step.key];
      const swappedEntry = swappedId ? candidates.find(c => c.p.id === swappedId) : null;
      const activeProduct = swappedEntry ? swappedEntry.p : defaultPick.p;
      const cheaperAlt = candidates.find(c => c.p.price < activeProduct.price)?.p || null;

      chosen.push({
        step: step.label,
        stepKey: step.key,
        product: activeProduct,
        originalProduct: defaultPick.p,
        cheaperAlt,
        isSwapped: Boolean(swappedEntry && swappedEntry.p.id !== defaultPick.p.id)
      });
      runningTotal += activeProduct.price;
    }

    if (!chosen.length) {
      const fallback = state.products
        .filter(p => ['cleansers', 'serums', 'skincreams', 'masks'].includes(p.section_id))
        .sort((a, b) => a.price - b.price)
        .slice(0, 3);
      for (const p of fallback) {
        chosen.push({ step: p.section, stepKey: p.id, product: p, originalProduct: p, cheaperAlt: null, isSwapped: false });
      }
    }

    return chosen;
  }

  function buildHairRoutine(concern, budget, swaps = {}) {
    const concernKeywords = {
      dry: ['oil repair', 'repair', 'argan', 'keratin', 'avocado', 'shea', 'alverde', 'mask', 'frizz', 'aloe', 'coconut', 'leave-in', 'spulung', 'haarmilch', 'ترطيب', 'جاف', 'هيشان', 'كيراتين', 'ارجان', 'افوكادو', 'شيا', 'تالف', 'متقصف'],
      fall: ['kesh king', 'anti-hairfall', 'onion', 'bhringaraj', 'tonikum', 'tonic', 'coffein', '108', 'sesa', 'تساقط', 'فروه', 'بصل', 'تقويه', 'كافيين'],
      dandruff: ['ketoconazole', 'dancel', 'tonikum', 'cooling', 'cica', 'shampoo', 'قشره', 'فروه', 'مهدئ']
    }[concern] || [];

    const stepsSpec = [
      { key: 'shampoo', label: 'الخطوة 1 · الغسيل / الشامبو', sections: ['shampoos'] },
      { key: 'tonic', label: 'الخطوة 2 · تونيك فروة الرأس', sections: ['tonics'] },
      { key: 'oil_mask', label: 'الخطوة 3 · زيت أو ماسك تغذية', sections: ['hairoils', 'hairmasks'] },
      { key: 'hairserum', label: 'الخطوة 4 · سيروم اللمسة الأخيرة', sections: ['hairserums'] }
    ];

    const scoreProduct = p => concernKeywords.reduce(
      (sum, k) => sum + (p._haystack.includes(normalizeText(k)) ? 3 : 0),
      0
    );

    const chosen = [];
    let runningTotal = 0;

    for (const step of stepsSpec) {
      const candidates = state.products
        .filter(p => step.sections.includes(p.section_id) && !(step.sections.includes('shampoos') && /leave-in|leave in/.test(p._haystack)) && !(step.sections.includes('tonics') && /cica cooling|tea tree|procsin/.test(p._haystack)))
        .map(p => ({ p, score: scoreProduct(p) }))
        .sort((a, b) => b.score - a.score || a.p.price - b.p.price);

      const defaultPick = candidates.find(c => runningTotal + c.p.price <= budget);
      if (!defaultPick) continue;

      const swappedId = swaps[step.key];
      const swappedEntry = swappedId ? candidates.find(c => c.p.id === swappedId) : null;
      const activeProduct = swappedEntry ? swappedEntry.p : defaultPick.p;
      const cheaperAlt = candidates.find(c => c.p.price < activeProduct.price)?.p || null;

      chosen.push({
        step: step.label,
        stepKey: step.key,
        product: activeProduct,
        originalProduct: defaultPick.p,
        cheaperAlt,
        isSwapped: Boolean(swappedEntry && swappedEntry.p.id !== defaultPick.p.id)
      });
      runningTotal += activeProduct.price;
    }

    return chosen;
  }

  function renderRoutineCardsHtml(routine, { quizType = 'skin', budget = 99999 } = {}) {
    if (!routine.length) {
      return '<p>مفيش منتجات مطابقة للميزانية دي حالياً، جرّبي ترفعي الميزانية شوية.</p>';
    }
    const total = routine.reduce((sum, x) => sum + x.product.price, 0);
    const ids = routine.map(x => x.product.id).join(',');
    const entriesStr = routine.map(x => `${x.product.id}:1`).join(',');
    const freeNote = total >= CONFIG.freeShippingThreshold
      ? '🎉 مؤهل للشحن المجاني'
      : `فاضلك ${formatMoney(CONFIG.freeShippingThreshold - total)} للشحن المجاني`;
    const budgetNote = budget < 99999
      ? (total <= budget
          ? `<div style="font-size:12px;color:var(--accent-sage);font-weight:700">✓ ضمن ميزانيتك (${formatMoney(budget)})</div>`
          : `<div style="font-size:12px;color:#8a3d1f;font-weight:700">⚠️ فوق الميزانية بـ ${formatMoney(total - budget)} — جرّبي "بديل أرخص"</div>`)
      : '';

    return `
      <div class="routine-results">
        <div class="routine-summary">
          <div>
            <strong>إجمالي الروتين (${routine.length} منتجات): ${formatMoney(total)}</strong>
            ${budgetNote}
            <div style="font-size:12.5px;color:var(--ink-secondary)">${freeNote}</div>
          </div>
          <div class="routine-summary-actions">
            <button type="button" class="btn btn-primary" data-action="add-routine" data-ids="${escapeHtml(ids)}">
              ضيف الروتين كله للسلة
            </button>
            <button type="button" class="btn btn-secondary" data-action="share-routine" data-entries="${escapeHtml(entriesStr)}">
              🔗 شاركي الروتين
            </button>
          </div>
        </div>

        ${routine.map(({ step, stepKey, product: p, cheaperAlt, isSwapped }) => `
          <div class="routine-card">
            <img src="${escapeHtml(p.image)}" alt="${escapeHtml(p.name)}" data-action="open-product" data-id="${escapeHtml(p.id)}">
            <div>
              <div class="routine-step-label">${escapeHtml(step)}</div>
              <div class="related-item-name" data-action="open-product" data-id="${escapeHtml(p.id)}">${escapeHtml(p.name)}</div>
              <div style="font-size:12px;color:var(--ink-secondary);margin-top:2px">${escapeHtml(p.short_ar)}</div>
              <div class="related-item-price">${escapeHtml(p.price_text)}</div>
              <div style="display:flex;flex-wrap:wrap;gap:6px">
                ${cheaperAlt ? `
                  <button type="button" class="swap-btn" data-action="swap-step" data-quiz="${escapeHtml(quizType)}" data-step="${escapeHtml(stepKey)}" data-alt="${escapeHtml(cheaperAlt.id)}">
                    🔄 بديل أرخص (−${formatMoney(p.price - cheaperAlt.price)})
                  </button>
                ` : ''}
                ${isSwapped ? `
                  <button type="button" class="swap-btn reset" data-action="reset-swap" data-quiz="${escapeHtml(quizType)}" data-step="${escapeHtml(stepKey)}">
                    ↩ رجّع الأصلي
                  </button>
                ` : ''}
              </div>
            </div>
            <button type="button" class="mini-add" data-action="cart-add" data-id="${escapeHtml(p.id)}">ضيف +</button>
          </div>
        `).join('')}
      </div>
    `;
  }

  function openSkinQuiz(showResults = true) {
    const q = state.quiz;
    const skinTypes = ['دهنية', 'جافة', 'مختلطة', 'حساسة'];
    const concerns = [
      { id: 'acne', label: 'حبوب وبثور' },
      { id: 'dry', label: 'جفاف وشد' },
      { id: 'dark', label: 'تصبغات ونضارة' },
      { id: 'aging', label: 'خطوط وتجاعيد' }
    ];
    const budgets = [
      { val: 800, label: 'لحد 800 ج.م' },
      { val: 1500, label: 'لحد 1500 ج.م' },
      { val: 99999, label: 'ميزانية مفتوحة' }
    ];

    const routine = showResults ? buildSkinRoutine(q.skinType, q.skinConcern, q.skinBudget, q.skinSwaps) : [];

    const html = `
      <div class="quiz-body">
        <h2>✨ منشئ روتين البشرة حسب الميزانية</h2>
        <p class="quiz-lead">اختاري نوع بشرتك وهدفك واكتبي ميزانيتك — وهنبني لك روتين كامل مع زرار "بديل أرخص" لكل خطوة.</p>

        <div class="quiz-group">
          <span class="quiz-group-title">1. نوع بشرتك إيه؟</span>
          <div class="choice-grid">
            ${skinTypes.map(t => `
              <button type="button" class="choice-btn ${q.skinType === t ? 'selected' : ''}" data-action="quiz-skin-type" data-val="${t}">${t}</button>
            `).join('')}
          </div>
        </div>

        <div class="quiz-group">
          <span class="quiz-group-title">2. أكتر حاجة عايزة تعالجيها؟</span>
          <div class="choice-grid">
            ${concerns.map(c => `
              <button type="button" class="choice-btn ${q.skinConcern === c.id ? 'selected' : ''}" data-action="quiz-skin-concern" data-val="${c.id}">${c.label}</button>
            `).join('')}
          </div>
        </div>

        <div class="quiz-group">
          <span class="quiz-group-title">3. ميزانيتك للروتين؟</span>
          <div class="choice-grid">
            ${budgets.map(b => `
              <button type="button" class="choice-btn ${q.skinBudget === b.val ? 'selected' : ''}" data-action="quiz-skin-budget" data-val="${b.val}">${b.label}</button>
            `).join('')}
          </div>
          <div class="budget-custom-row">
            <input type="number" id="customBudgetInput" min="250" max="10000" step="50" value="${q.skinBudget < 99999 ? q.skinBudget : ''}" placeholder="أو اكتبي أي مبلغ بالمصري (مثلاً 1100)...">
            <button type="button" class="btn btn-secondary" style="padding:8px 14px;font-size:13px" data-action="apply-custom-budget" data-quiz="skin">طبّق الميزانية</button>
          </div>
        </div>

        ${renderRoutineCardsHtml(routine, { quizType: 'skin', budget: q.skinBudget })}
      </div>
    `;

    showModal(html, { narrow: true, modalState: { type: 'skin-quiz' } });
  }

  function openHairQuiz() {
    const q = state.quiz;
    const concerns = [
      { id: 'dry', label: 'جفاف وهيشان وتلف' },
      { id: 'fall', label: 'تساقط وتقوية' },
      { id: 'dandruff', label: 'قشرة وفروة الرأس' }
    ];
    const budgets = [
      { val: 600, label: 'لحد 600 ج.م' },
      { val: 1200, label: 'لحد 1200 ج.م' },
      { val: 99999, label: 'ميزانية مفتوحة' }
    ];

    const routine = buildHairRoutine(q.hairConcern, q.hairBudget, q.hairSwaps);

    const html = `
      <div class="quiz-body">
        <h2>💇 منشئ روتين الشعر حسب الميزانية</h2>
        <p class="quiz-lead">اختاري مشكلتك واكتبي ميزانيتك وهنبني لك روتين من منتجات الشعر مع إمكانية تبديل أي خطوة ببديل أرخص.</p>

        <div class="quiz-group">
          <span class="quiz-group-title">1. إيه أكتر مشكلة بتواجه شعرك؟</span>
          <div class="choice-grid">
            ${concerns.map(c => `
              <button type="button" class="choice-btn ${q.hairConcern === c.id ? 'selected' : ''}" data-action="quiz-hair-concern" data-val="${c.id}">${c.label}</button>
            `).join('')}
          </div>
        </div>

        <div class="quiz-group">
          <span class="quiz-group-title">2. ميزانيتك؟</span>
          <div class="choice-grid">
            ${budgets.map(b => `
              <button type="button" class="choice-btn ${q.hairBudget === b.val ? 'selected' : ''}" data-action="quiz-hair-budget" data-val="${b.val}">${b.label}</button>
            `).join('')}
          </div>
          <div class="budget-custom-row">
            <input type="number" id="customBudgetInput" min="250" max="10000" step="50" value="${q.hairBudget < 99999 ? q.hairBudget : ''}" placeholder="أو اكتبي أي مبلغ بالمصري (مثلاً 900)...">
            <button type="button" class="btn btn-secondary" style="padding:8px 14px;font-size:13px" data-action="apply-custom-budget" data-quiz="hair">طبّق الميزانية</button>
          </div>
        </div>

        ${renderRoutineCardsHtml(routine, { quizType: 'hair', budget: q.hairBudget })}
      </div>
    `;

    showModal(html, { narrow: true, modalState: { type: 'hair-quiz' } });
  }

  function openGuide(type) {
    const isSkin = type === 'skin';
    const html = isSkin
      ? `
        <div class="quiz-body">
          <h2>إزاي أعرف نوع بشرتي؟</h2>
          <p class="quiz-lead">اختبار بسيط في البيت: اغسل وشك بغسول لطيف وسيبه ساعة كاملة من غير أي منتجات، وبعدين لاحظ بشرتك:</p>
          <div class="guide-cards">
            <div class="guide-card">
              <h4>البشرة الدهنية</h4>
              <p>لمعان واضح في الوش كله مع مسام أوسع وميل لظهور الحبوب أو الرؤوس السوداء.</p>
            </div>
            <div class="guide-card">
              <h4>البشرة الجافة</h4>
              <p>إحساس بالشد أو خشونة أو قشور خفيفة، وبتحتاج ترطيب غني ومستمر.</p>
            </div>
            <div class="guide-card">
              <h4>البشرة المختلطة</h4>
              <p>لمعان في الجبهة والأنف والدقن (T-Zone)، بينما الخدود عادية أو مايلة للجفاف.</p>
            </div>
            <div class="guide-card">
              <h4>البشرة الحساسة</h4>
              <p>بتحمر أو تلسع بسرعة مع المنتجات القوية أو العطور، وبتحب مكونات مهدئة زي السنتيلا والبانثينول.</p>
            </div>
          </div>
          <div style="margin-top:18px;text-align:center">
            <button type="button" class="btn btn-primary" data-open="skin-quiz">ابدأ اختبار البشرة ورشّحلي روتين ✨</button>
          </div>
        </div>
      `
      : `
        <div class="quiz-body">
          <h2>إزاي أعرف نوع شعري؟</h2>
          <p class="quiz-lead">بص على شعرك وفروة راسك بعد الغسيل بيوم كامل ولاحظ العلامات دي:</p>
          <div class="guide-cards">
            <div class="guide-card">
              <h4>الشعر الدهني</h4>
              <p>الجذور بتزيت بسرعة وتحتاج غسيل متكرر، وبيليق معاه شامبو متوازن وتونيك فروة.</p>
            </div>
            <div class="guide-card">
              <h4>الشعر الجاف والهايش</h4>
              <p>ملمس ناشف وبيهيش بسهولة، وبيستفيد جداً من الزيوت والماسكات والبلسم والسيروم.</p>
            </div>
            <div class="guide-card">
              <h4>الشعر المختلط</h4>
              <p>فروة الرأس دهنية لكن الأطراف ناشفة؛ اغسل الفروة كويس وركّز البلسم والزيت على الأطراف.</p>
            </div>
            <div class="guide-card">
              <h4>التساقط والقشرة</h4>
              <p>لو فيه قشرة ابدأ بشامبو مخصص للقشرة؛ وللتساقط استخدم زيت أعشاب أو تونيك فروة بانتظام.</p>
            </div>
          </div>
          <div style="margin-top:18px;text-align:center">
            <button type="button" class="btn btn-primary" data-open="hair-quiz">ابدأ اختبار الشعر ورشّحلي روتين 💇</button>
          </div>
        </div>
      `;

    showModal(html, { narrow: true, modalState: { type: `${type}-guide` } });
  }

  /* ========================================================================
     Filter Helpers & Event Wiring
     ======================================================================== */

  function resetAllFilters({ scrollToCatalog = false } = {}) {
    state.filters = {
      section: 'all',
      quickGroup: '',
      concern: '',
      maxPrice: 99999,
      sort: 'default',
      query: '',
      wishlistOnly: false
    };
    dom.searchInput.value = '';
    dom.searchClearBtn.classList.remove('visible');
    dom.concernFilter.value = '';
    dom.priceFilter.value = '99999';
    dom.sortFilter.value = 'default';
    updateHeaderCounters();
    renderSectionChips();
    renderCatalog();
    if (scrollToCatalog) {
      document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
    }
  }

  function applyQuickGroup(groupKey) {
    closeMenu();
    if (!QUICK_GROUPS[groupKey]) return;
    state.filters.section = 'all';
    state.filters.wishlistOnly = false;
    state.filters.concern = '';
    state.filters.quickGroup = groupKey;
    dom.concernFilter.value = '';
    updateHeaderCounters();
    renderSectionChips();
    renderCatalog();
    document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
  }

  async function copyText(text, successMsg) {
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(text);
      } else {
        const tmp = document.createElement('input');
        tmp.value = text;
        document.body.appendChild(tmp);
        tmp.select();
        document.execCommand('copy');
        tmp.remove();
      }
      showToast(successMsg);
    } catch {
      showToast('تعذر النسخ تلقائياً، يمكنك نسخ الرابط يدوياً');
    }
  }

  async function copyProductLink(productId) {
    const url = new URL(window.location.href);
    url.searchParams.delete('routine');
    url.searchParams.set('product', productId);
    await copyText(url.toString(), 'تم نسخ رابط المنتج ✓');
  }

  function applyCustomBudget(quizType) {
    const input = document.getElementById('customBudgetInput');
    if (!input) return;
    const val = parseInt(normalizeText(input.value), 10);
    if (!val || val < 200) {
      showToast('اكتبي مبلغ لا يقل عن 200 ج.م');
      input.focus();
      return;
    }
    if (quizType === 'hair') {
      state.quiz.hairBudget = val;
      state.quiz.hairSwaps = {};
      openHairQuiz();
    } else {
      state.quiz.skinBudget = val;
      state.quiz.skinSwaps = {};
      openSkinQuiz();
    }
  }

  function handleDelegatedClick(event) {
    const openTrigger = event.target.closest('[data-open]');
    if (openTrigger) {
      const target = openTrigger.dataset.open;
      if (target === 'skin-quiz') openSkinQuiz();
      else if (target === 'hair-quiz') openHairQuiz();
      else if (target === 'skin-guide') openGuide('skin');
      else if (target === 'hair-guide') openGuide('hair');
      else if (target === 'glossary') openGlossaryModal(null);
      else if (target === 'starter-plan') openStarterPlanModal();
      else if (target === 'consult') openConsultModal();
      else if (target === 'cosmetic-hub') openCosmeticHub();
      else if (target === 'nutrition-hub') openNutritionHub();
      return;
    }

    const groupTrigger = event.target.closest('[data-quick-group]');
    if (groupTrigger) {
      applyQuickGroup(groupTrigger.dataset.quickGroup);
      return;
    }

    const actionEl = event.target.closest('[data-action]');
    if (!actionEl) return;

    const action = actionEl.dataset.action;
    const id = actionEl.dataset.id;

    switch (action) {
      case 'toggle-wish':
        event.stopPropagation();
        toggleWishlist(id);
        break;
      case 'toggle-compare':
        event.stopPropagation();
        toggleCompare(id);
        break;
      case 'open-compare':
        openCompareModal();
        break;
      case 'compare-ids': {
        const ids = (actionEl.dataset.ids || '').split(',').filter(x => state.productMap.has(x)).slice(0, 3);
        if (ids.length >= 2) {
          const prev = state.compare.slice();
          state.compare = ids;
          prev.forEach(refreshCardState);
          ids.forEach(refreshCardState);
          renderCompareTray();
          openCompareModal(ids);
        }
        break;
      }
      case 'clear-compare': {
        const prev = state.compare.slice();
        state.compare = [];
        prev.forEach(refreshCardState);
        renderCompareTray();
        if (state.activeModal?.type === 'compare') closeModal();
        showToast('تم مسح قائمة المقارنة');
        break;
      }
      case 'open-product':
        openProductModal(id);
        break;
      case 'open-glossary':
        openGlossaryModal(id || null);
        break;
      case 'cosmetic-filter':
        state.cosmeticHub.filter = actionEl.dataset.val || 'all';
        if (state.cosmeticHub.filter === 'all') state.cosmeticHub.query = '';
        openCosmeticHub();
        break;
      case 'nutrition-filter':
        state.nutritionHub.filter = actionEl.dataset.val || 'all';
        openNutritionHub();
        break;
      case 'browse-group': {
        const groupKey = actionEl.dataset.group;
        closeModal();
        applyQuickGroup(groupKey);
        break;
      }
      case 'filter-ingredient': {
        const query = actionEl.dataset.query || '';
        closeModal();
        state.filters.section = 'all';
        state.filters.quickGroup = '';
        state.filters.wishlistOnly = false;
        state.filters.concern = '';
        state.filters.query = query;
        dom.concernFilter.value = '';
        dom.searchInput.value = query;
        dom.searchClearBtn.classList.toggle('visible', query.length > 0);
        updateHeaderCounters();
        renderSectionChips();
        renderCatalog();
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        break;
      }
      case 'open-starter-plan':
        openStarterPlanModal(actionEl.dataset.type || state.planType, state.planDays);
        break;
      case 'set-plan-days': {
        const days = Number(actionEl.dataset.days) === 14 ? 14 : 28;
        const planType = actionEl.dataset.type || state.planType;
        const productId = actionEl.dataset.productId;
        state.planDays = days;
        if (productId && state.activeModal?.type === 'product') {
          openProductModal(productId, { pushUrl: false });
        } else {
          openStarterPlanModal(planType, days);
        }
        break;
      }
      case 'set-plan-type':
        openStarterPlanModal(actionEl.dataset.type || 'retinol', state.planDays);
        break;
      case 'open-consult':
        openConsultModal(id || null);
        break;
      case 'open-consult-area': {
        const area = actionEl.dataset.area;
        if (area && CONSULT_OPTIONS[area]) {
          state.consult.area = area;
          state.consult.type = CONSULT_OPTIONS[area].types[0];
          state.consult.concern = CONSULT_OPTIONS[area].concerns[0];
          state.consult.note = '';
        }
        openConsultModal();
        break;
      }
      case 'open-consult-cart':
        openConsultModal(null, { fromCart: true });
        break;
      case 'consult-pick': {
        const field = actionEl.dataset.field;
        const val = actionEl.dataset.val;
        const noteEl = document.getElementById('consultNoteInput');
        if (noteEl) state.consult.note = noteEl.value;
        if (field === 'area' && CONSULT_OPTIONS[val]) {
          state.consult.area = val;
          state.consult.type = CONSULT_OPTIONS[val].types[0];
          state.consult.concern = CONSULT_OPTIONS[val].concerns[0];
        } else if (field && val) {
          state.consult[field] = val;
        }
        openConsultModal();
        break;
      }
      case 'send-consult': {
        const noteEl = document.getElementById('consultNoteInput');
        if (noteEl) state.consult.note = noteEl.value.trim();
        const url = `https://wa.me/${CONFIG.waPhone}?text=${encodeURIComponent(buildConsultMessage())}`;
        window.open(url, '_blank', 'noopener');
        break;
      }
      case 'cart-add':
      case 'cart-inc':
        event.stopPropagation();
        updateCart(id, 1);
        if (state.activeModal?.type === 'compare') openCompareModal();
        else if (state.activeModal?.type === 'cosmetic-hub') refreshCosmeticGridOnly();
        else if (state.activeModal?.type === 'nutrition-hub') openNutritionHub();
        break;
      case 'cart-dec':
        event.stopPropagation();
        updateCart(id, -1);
        if (state.activeModal?.type === 'compare') openCompareModal();
        else if (state.activeModal?.type === 'cosmetic-hub') refreshCosmeticGridOnly();
        else if (state.activeModal?.type === 'nutrition-hub') openNutritionHub();
        break;
      case 'set-section':
        state.filters.section = actionEl.dataset.section || 'all';
        state.filters.quickGroup = '';
        state.filters.wishlistOnly = false;
        updateHeaderCounters();
        renderSectionChips();
        renderCatalog();
        if (state.filters.section !== 'all') {
          document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
        }
        break;
      case 'clear-filters':
        resetAllFilters();
        break;
      case 'close-modal':
        closeModal();
        break;
      case 'close-cart':
        closeCart();
        break;
      case 'copy-link':
        copyProductLink(id);
        break;
      case 'switch-gallery': {
        const mainImg = document.getElementById('detailMainImg');
        const nextSrc = actionEl.dataset.src;
        if (mainImg && nextSrc) {
          mainImg.src = nextSrc;
          dom.modalSheet.querySelectorAll('.detail-thumb').forEach(btn => {
            btn.classList.toggle('active', btn === actionEl);
          });
        }
        break;
      }
      case 'add-routine': {
        const ids = (actionEl.dataset.ids || '').split(',').filter(Boolean);
        addBatchToCart(ids);
        break;
      }
      case 'share-routine': {
        const entries = parseRoutineParam(actionEl.dataset.entries || '');
        shareRoutineEntries(entries);
        break;
      }
      case 'share-cart': {
        const entries = getCartItems().map(({ product: p, qty }) => ({ id: p.id, qty }));
        shareRoutineEntries(entries);
        break;
      }
      case 'apply-shared-routine': {
        const entries = parseRoutineParam(actionEl.dataset.entries || '');
        let added = 0;
        for (const { id: pid, qty } of entries) {
          state.cart[pid] = (state.cart[pid] || 0) + qty;
          refreshCardState(pid);
          added++;
        }
        if (added > 0) {
          saveJson(CONFIG.storageCartKey, state.cart);
          updateHeaderCounters();
          closeModal();
          openCart();
          showToast(`تمت إضافة ${added} منتجات من الروتين للسلة ✓`);
        }
        break;
      }
      case 'reorder-last':
        reorderLastCart();
        break;
      case 'swap-step': {
        const quizType = actionEl.dataset.quiz;
        const stepKey = actionEl.dataset.step;
        const altId = actionEl.dataset.alt;
        if (quizType === 'hair') {
          state.quiz.hairSwaps[stepKey] = altId;
          openHairQuiz();
        } else {
          state.quiz.skinSwaps[stepKey] = altId;
          openSkinQuiz();
        }
        showToast('تم التبديل للبديل الأرخص ✓');
        break;
      }
      case 'reset-swap': {
        const quizType = actionEl.dataset.quiz;
        const stepKey = actionEl.dataset.step;
        if (quizType === 'hair') {
          delete state.quiz.hairSwaps[stepKey];
          openHairQuiz();
        } else {
          delete state.quiz.skinSwaps[stepKey];
          openSkinQuiz();
        }
        break;
      }
      case 'apply-custom-budget':
        applyCustomBudget(actionEl.dataset.quiz || 'skin');
        break;
      case 'quiz-skin-type':
        state.quiz.skinType = actionEl.dataset.val;
        state.quiz.skinSwaps = {};
        openSkinQuiz();
        break;
      case 'quiz-skin-concern':
        state.quiz.skinConcern = actionEl.dataset.val;
        state.quiz.skinSwaps = {};
        openSkinQuiz();
        break;
      case 'quiz-skin-budget':
        state.quiz.skinBudget = Number(actionEl.dataset.val) || 1500;
        state.quiz.skinSwaps = {};
        openSkinQuiz();
        break;
      case 'quiz-hair-concern':
        state.quiz.hairConcern = actionEl.dataset.val;
        state.quiz.hairSwaps = {};
        openHairQuiz();
        break;
      case 'quiz-hair-budget':
        state.quiz.hairBudget = Number(actionEl.dataset.val) || 1200;
        state.quiz.hairSwaps = {};
        openHairQuiz();
        break;
      case 'retry-load':
        loadCatalog();
        break;
      default:
        break;
    }
  }

  function bindEvents() {
    document.addEventListener('click', handleDelegatedClick);

    dom.modalSheet.addEventListener('input', e => {
      if (!e.target) return;
      if (e.target.id === 'consultNoteInput') {
        state.consult.note = e.target.value;
        const pre = document.getElementById('consultPreview');
        if (pre) pre.textContent = buildConsultMessage();
      } else if (e.target.id === 'cosmeticSearchInput') {
        state.cosmeticHub.query = e.target.value;
        refreshCosmeticGridOnly();
      }
    });

    dom.modalSheet.addEventListener('change', e => {
      if (e.target && e.target.id === 'cosmeticSortSelect') {
        state.cosmeticHub.sort = e.target.value || 'default';
        refreshCosmeticGridOnly();
      }
    });

    dom.modalSheet.addEventListener('keydown', e => {
      if (e.key === 'Enter' && e.target && e.target.id === 'customBudgetInput') {
        e.preventDefault();
        applyCustomBudget(state.activeModal?.type === 'hair-quiz' ? 'hair' : 'skin');
      }
    });

    document.addEventListener('error', event => {
      const target = event.target;
      if (target instanceof HTMLImageElement && !target.dataset.fallbackApplied) {
        target.dataset.fallbackApplied = '1';
        target.classList.add('img-fallback');
        target.src = 'kutila-mark.png';
      }
    }, true);

    dom.menuBtn.addEventListener('click', openMenu);
    if (dom.menuTooltipOpen) {
      dom.menuTooltipOpen.addEventListener('click', () => {
        hideMenuTooltip({ markSeen: true });
        openMenu();
      });
    }
    if (dom.menuTooltipClose) {
      dom.menuTooltipClose.addEventListener('click', e => {
        e.stopPropagation();
        hideMenuTooltip({ markSeen: true });
      });
    }
    dom.closeMenuBtn.addEventListener('click', closeMenu);
    dom.cartBtn.addEventListener('click', openCart);
    dom.closeCartBtn.addEventListener('click', closeCart);

    dom.clearCartBtn.addEventListener('click', () => {
      state.cart = {};
      saveJson(CONFIG.storageCartKey, state.cart);
      updateHeaderCounters();
      renderCartDrawer();
      renderCatalog();
      showToast('تم تفريغ السلة');
    });

    dom.overlay.addEventListener('click', () => {
      closeMenu();
      closeCart();
    });

    dom.modalBackdrop.addEventListener('click', e => {
      if (e.target === dom.modalBackdrop) closeModal();
    });

    document.addEventListener('keydown', e => {
      if (e.key === 'Escape') {
        if (dom.modalBackdrop.classList.contains('open')) closeModal();
        else if (dom.cartDrawer.classList.contains('open')) closeCart();
        else if (dom.sideMenu.classList.contains('open')) closeMenu();
        else if (dom.menuTooltip && dom.menuTooltip.classList.contains('visible')) hideMenuTooltip({ markSeen: true });
      }
    });

    dom.brandHome.addEventListener('click', e => {
      e.preventDefault();
      resetAllFilters();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    dom.focusSearchBtn.addEventListener('click', () => {
      dom.searchInput.scrollIntoView({ behavior: 'smooth', block: 'center' });
      setTimeout(() => dom.searchInput.focus(), 200);
    });

    dom.wishlistFilterBtn.addEventListener('click', () => {
      state.filters.wishlistOnly = !state.filters.wishlistOnly;
      if (state.filters.wishlistOnly) {
        state.filters.section = 'all';
        state.filters.quickGroup = '';
      }
      updateHeaderCounters();
      renderSectionChips();
      renderCatalog();
      if (state.filters.wishlistOnly) {
        document.getElementById('catalog').scrollIntoView({ behavior: 'smooth' });
      }
    });

    dom.heroSkinQuizBtn.addEventListener('click', () => openSkinQuiz());
    dom.heroHairQuizBtn.addEventListener('click', () => openHairQuiz());

    let searchDebounce;
    dom.searchInput.addEventListener('input', e => {
      const val = e.target.value;
      dom.searchClearBtn.classList.toggle('visible', val.length > 0);
      clearTimeout(searchDebounce);
      searchDebounce = setTimeout(() => {
        state.filters.query = val.trim();
        renderCatalog();
      }, 120);
    });

    dom.searchClearBtn.addEventListener('click', () => {
      dom.searchInput.value = '';
      dom.searchClearBtn.classList.remove('visible');
      state.filters.query = '';
      renderCatalog();
      dom.searchInput.focus();
    });

    dom.concernFilter.addEventListener('change', e => {
      state.filters.concern = e.target.value;
      state.filters.quickGroup = '';
      renderCatalog();
    });

    dom.priceFilter.addEventListener('change', e => {
      state.filters.maxPrice = Number(e.target.value) || 99999;
      renderCatalog();
    });

    dom.sortFilter.addEventListener('change', e => {
      state.filters.sort = e.target.value;
      renderCatalog();
    });

    dom.clearFiltersBtn.addEventListener('click', () => resetAllFilters());

    dom.checkoutForm.addEventListener('submit', submitWhatsAppOrder);
    [
      [dom.custName, dom.fieldName],
      [dom.custPhone, dom.fieldPhone],
      [dom.custAddress, dom.fieldAddress]
    ].forEach(([input, wrapper]) => {
      input.addEventListener('input', () => {
        wrapper.classList.remove('invalid');
        persistCustomerForm();
      });
    });
    dom.payMethod.addEventListener('change', persistCustomerForm);

    window.addEventListener('scroll', () => {
      const y = window.scrollY;
      dom.siteHeader.classList.toggle('scrolled', y > 12);
      dom.backTopBtn.classList.toggle('visible', y > 500);
    }, { passive: true });

    dom.backTopBtn.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  function initIntroSplash() {
    const splash = document.getElementById('introSplash');
    const video = document.getElementById('introVideo');
    const skipBtn = document.getElementById('introSkipBtn');
    const params = new URLSearchParams(window.location.search);

    if (!splash) {
      scheduleMenuTooltip(650);
      return;
    }

    const reducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const alreadyShown = getSessionFlag('kutilaIntroSeen');

    if (params.has('product') || params.has('routine')) {
      splash.remove();
      return;
    }

    if (reducedMotion || alreadyShown) {
      splash.remove();
      scheduleMenuTooltip(650);
      return;
    }

    let dismissed = false;
    const dismiss = () => {
      if (dismissed) return;
      dismissed = true;
      setSessionFlag('kutilaIntroSeen');
      splash.classList.add('hidden');
      setTimeout(() => splash.remove(), 600);
      scheduleMenuTooltip(550);
    };

    const timer = setTimeout(dismiss, 4200);
    const finishNow = () => {
      clearTimeout(timer);
      dismiss();
    };

    if (skipBtn) skipBtn.addEventListener('click', finishNow);
    if (video) {
      video.addEventListener('ended', finishNow);
      video.addEventListener('error', finishNow);
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    cacheDom();
    syncMenuDotState();
    initIntroSplash();
    bindEvents();
    loadCatalog();
  });
})();
