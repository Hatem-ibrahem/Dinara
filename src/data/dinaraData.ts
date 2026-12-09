export const DINARA_LOGO_URL =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuD3JTO6Ar-_K_9fKXS7orLa0Rx0lRoQJlr92Yi6n8GnsFDBcYeTGzj3MFAQmZIX9wq9L1L2fLR7h0HFa-OgojSd_wKxchb6Lek3rVmxX8RfFw1DfIK_3ro7-811GUGbmeM-S1Uus-FpBJnHIR3ri7I7R9NzD9GXQXP88FHntlHjEF7KdyG8TPfakWTMhcbcJVYGmUQq3XQK5DpX8rHNjLYDC1k58Ae5-yeD4aOLMAynqX2qt47lu4s';

export type ServiceId = 'training' | 'software' | 'networks' | 'content';

export interface NavLinkItem {
  label: string;
  href: string;
}

export interface GrowthStep {
  id: string;
  number: string;
  icon: string;
  title: string;
  description: string;
  linkedService?: ServiceId;
  featured?: boolean;
}

export interface ServiceItem {
  id: ServiceId;
  icon: string;
  title: string;
  description: string;
  audience: string;
  deliverables: string[];
}

export interface VisionPillar {
  icon: string;
  title: string;
  description: string;
}

export interface ContactInfoItem {
  id: string;
  icon: string;
  label: string;
  value: string;
  dir?: 'ltr' | 'rtl';
  copyable?: boolean;
  href?: string;
}

export const NAV_LINKS: NavLinkItem[] = [
  { label: 'من نحن', href: '#about' },
  { label: 'خدماتنا', href: '#services' },
  { label: 'رؤيتنا', href: '#vision' },
  { label: 'تواصل معنا', href: '#contact' },
];

export const GROWTH_STEPS: GrowthStep[] = [
  {
    id: 'step-1',
    number: '01',
    icon: 'school',
    title: 'التعلم والتأهيل العملي',
    description: 'برامج تدريبية موجهة لتطوير المهارات التطبيقية.',
    linkedService: 'training',
  },
  {
    id: 'step-2',
    number: '02',
    icon: 'code',
    title: 'الأنظمة البرمجية',
    description: 'تطوير تطبيقات ومواقع وقواعد بيانات مخصصة.',
    linkedService: 'software',
  },
  {
    id: 'step-3',
    number: '03',
    icon: 'lan',
    title: 'الشبكات والبنية التحتية',
    description: 'تصميم وإدارة شبكات الحاسب وحلول IT.',
    linkedService: 'networks',
  },
  {
    id: 'step-4',
    number: '04',
    icon: 'rocket_launch',
    title: 'سوق العمل والحلول العملية',
    description: 'جاهزية حقيقية ومشاريع قابلة للتطبيق.',
    featured: true,
  },
];

export const ABOUT_STRENGTHS: string[] = [
  'تدريب عملي تطبيقي',
  'أنظمة برمجية وحلول IT مخصصة',
  'جاهزية حقيقية لسوق العمل',
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'training',
    icon: 'school',
    title: 'التدريب والتعليم',
    description:
      'تنظيم وتقديم الدورات التدريبية، وبرامج التطوير التعليمي والمهني، وتنمية المهارات العملية للطلاب والخريجين والباحثين عن عمل.',
    audience: 'الطلاب والخريجون والباحثون عن عمل وفرق المؤسسات',
    deliverables: [
      'برامج تدريبية تطبيقية مبنية على مشاريع واقعية',
      'مسارات تأهيل مهني وتقني متوافقة مع سوق العمل',
      'ورش عمل تخصصية لرفع كفاءة الكوادر في الشركات',
    ],
  },
  {
    id: 'software',
    icon: 'developer_mode',
    title: 'تطوير البرمجيات والتطبيقات',
    description:
      'تصميم وتطوير المواقع الإلكترونية، وتطبيقات الهواتف الذكية، والأنظمة الإلكترونية، وقواعد البيانات، وتقديم حلول برمجية مصممة خصيصاً لاحتياجات الأفراد والشركات.',
    audience: 'الشركات الناشئة والمؤسسات التعليمية والقطاعات التجارية',
    deliverables: [
      'مواقع إلكترونية ومنصات ويب متجاوبة وسريعة',
      'تطبيقات هواتف ذكية ولوحات تحكم إدارية متكاملة',
      'تصميم وإدارة قواعد البيانات والربط البرمجي للأنظمة',
    ],
  },
  {
    id: 'networks',
    icon: 'router',
    title: 'الشبكات وحلول تكنولوجيا المعلومات',
    description:
      'تصميم وتنفيذ شبكات الحاسب والبنية التحتية للإنترنت، وتهيئة أجهزة الشبكات، وتقديم خدمات إدارة وصيانة الشبكات.',
    audience: 'المكاتب والشركات والمراكز التدريبية والمؤسسات',
    deliverables: [
      'تخطيط وتنفيذ شبكات الحاسب والبنية التحتية للاتصال',
      'تهيئة الموجهات والمبدلات وأنظمة الحماية والشبكات',
      'عقود إدارة وصيانة دورية ودعم فني موثوق',
    ],
  },
  {
    id: 'content',
    icon: 'movie_edit',
    title: 'إنتاج المحتوى الرقمي',
    description:
      'ابتكار التصاميم الجرافيكية والمواد الإعلانية، وإنتاج الفيديوهات التعليمية والتسويقية، وتطوير المحتوى السمعي والبصري والتقارير الرقمية والعروض التقديمية.',
    audience: 'المؤسسات التعليمية والعلامات التجارية وصنّاع البرامج',
    deliverables: [
      'تصميم الهويات البصرية والمواد الإعلانية والمنشورات',
      'إنتاج ومونتاج الفيديوهات التعليمية والتسويقية',
      'إعداد العروض التقديمية الاحترافية والتقارير الرقمية',
    ],
  },
];

export const VISION_PILLARS: VisionPillar[] = [
  {
    icon: 'auto_stories',
    title: 'التعليم',
    description: 'تطوير مهارات عملية حقيقية تواكب احتياجات العصر الرقمي.',
  },
  {
    icon: 'memory',
    title: 'التكنولوجيا',
    description: 'بناء أنظمة برمجية وبنية تحتية تقنية موثوقة وفعالة.',
  },
  {
    icon: 'work_outline',
    title: 'فرص سوق العمل',
    description: 'تمكين الكوادر والشركات من تحقيق نمو مستدام ونتائج ملموسة.',
  },
];

export const CONTACT_ITEMS: ContactInfoItem[] = [
  {
    id: 'email',
    icon: 'mail',
    label: 'البريد الإلكتروني',
    value: 'info@dinara.edu',
    dir: 'ltr',
    copyable: true,
    href: 'mailto:info@dinara.edu',
  },
  {
    id: 'phone',
    icon: 'call',
    label: 'رقم الهاتف',
    value: '+966 50 000 0000',
    dir: 'ltr',
    copyable: true,
    href: 'tel:+966500000000',
  },
  {
    id: 'location',
    icon: 'location_on',
    label: 'الموقع',
    value: 'الرياض، المملكة العربية السعودية',
  },
  {
    id: 'hours',
    icon: 'schedule',
    label: 'مواعيد العمل',
    value: 'الأحد – الخميس: 9:00 صباحاً – 5:00 مساءً',
  },
];
