const translations = {
  en: {
    title: 'Yonatan | Full-Stack Developer Portfolio',
    home: 'Home', about: 'About', projects: 'Projects', contact: 'Contact',
    personalName: 'Yonatan',
    greeting: "Hello, I'm", developer: "I'm a Full-Stack Developer.", viewWork: 'View My Work',
    aboutText: 'I’m Yonatan, a full-stack developer who enjoys turning ideas into useful, reliable applications. I build responsive interfaces with React and develop the APIs and business logic behind them with Laravel. My work spans e-commerce and healthcare, with a focus on creating products that are straightforward to use and maintain.',
    shabakaDesc: 'A full-stack B2B e-commerce platform designed for selling networking and telecommunications equipment to businesses and organizations.',
    tahurDesc: 'A telehealth application serving patients throughout Saudi Arabia, offering convenient access to medical consultations from anywhere. Users can discover doctors across various specialties, check real-time availability, schedule appointments, and receive care through secure digital consultations without visiting a clinic.',
    drznDesc: 'An e-commerce website serving customers in Riyadh, offering a wide range of products online. Users can browse categories, view product details, add items to their cart, and complete purchases through a secure checkout process.',
    preview: 'PREVIEW', learnMore: 'LEARN MORE',
    contactIntro: "Have a question or want to work together? Leave your details and I'll get back to you as soon as possible.",
    name: 'Name', email: 'Email', message: 'Message', submit: 'SUBMIT',
    success: 'Message sent successfully!', confirmationError: 'Failed to send confirmation email.', sendError: 'Failed to send message. Please try again.',
    required: 'Please fill out this field.', invalidEmail: 'Please enter a valid email address.',
    emailLink: 'Email', language: 'Language',
  },
  ar: {
    title: 'يوناتان | معرض أعمال مطور تطبيقات متكامل',
    home: 'الرئيسية', about: 'نبذة عني', projects: 'المشاريع', contact: 'تواصل معي',
    personalName: 'يوناتان',
    greeting: 'مرحبًا، أنا', developer: 'مطور تطبيقات متكامل.', viewWork: 'تعرّف على أعمالي',
    aboutText: 'أنا يوناتان، مطور تطبيقات متكامل أستمتع بتحويل الأفكار إلى تطبيقات مفيدة وموثوقة. أبني واجهات متجاوبة باستخدام React، وأطوّر واجهات برمجة التطبيقات والمنطق الخلفي باستخدام Laravel. تشمل أعمالي التجارة الإلكترونية والرعاية الصحية، مع التركيز على إنشاء منتجات سهلة الاستخدام والصيانة.',
    shabakaDesc: 'منصة تجارة إلكترونية متكاملة بين الشركات، مصممة لبيع معدات الشبكات والاتصالات للشركات والمؤسسات.',
    tahurDesc: 'تطبيق للرعاية الصحية عن بُعد يخدم المرضى في جميع أنحاء المملكة العربية السعودية، ويتيح الوصول إلى الاستشارات الطبية من أي مكان. يمكن للمستخدمين البحث عن الأطباء في تخصصات مختلفة، والتحقق من المواعيد المتاحة، وحجز المواعيد، والحصول على الرعاية عبر استشارات رقمية آمنة دون زيارة العيادة.',
    drznDesc: 'موقع للتجارة الإلكترونية يخدم العملاء في الرياض ويقدم مجموعة واسعة من المنتجات. يمكن للمستخدمين تصفح الفئات، وعرض تفاصيل المنتجات، وإضافة المنتجات إلى السلة، وإتمام الشراء عبر عملية دفع آمنة.',
    preview: 'معاينة', learnMore: 'المزيد من التفاصيل',
    contactIntro: 'هل لديك سؤال أو ترغب في العمل معي؟ اترك بياناتك وسأتواصل معك في أقرب وقت ممكن.',
    name: 'الاسم', email: 'البريد الإلكتروني', message: 'الرسالة', submit: 'إرسال',
    success: 'تم إرسال رسالتك بنجاح!', confirmationError: 'تعذّر إرسال رسالة التأكيد عبر البريد الإلكتروني.', sendError: 'تعذّر إرسال الرسالة. يرجى المحاولة مرة أخرى.',
    required: 'يرجى تعبئة هذا الحقل.', invalidEmail: 'يرجى إدخال بريد إلكتروني صحيح.',
    emailLink: 'البريد الإلكتروني', language: 'اللغة',
  },
}

export function getTranslation(language, key) {
  return translations[language]?.[key] ?? translations.en[key] ?? key
}
