export type Language = 'ar' | 'en';

export interface Translations {
  nav: {
    about: string;
    services: string;
    vision: string;
    contact: string;
    startNow: string;
    langToggle: string;
  };
  hero: {
    badge: string;
    headline: string;
    description: string;
    servicesBtn: string;
    contactBtn: string;
    cardTitle: string;
    cardSubtitle: string;
    badgeComplete: string;
    steps: {
      title: string;
      description: string;
    }[];
  };
  aboutSection: {
    label: string;
    headline: string;
    description: string;
    points: string[];
    cards: {
      educationTitle: string;
      educationSub: string;
      programmingTitle: string;
      programmingSub: string;
      infrastructureTitle: string;
      infrastructureSub: string;
    };
  };
  servicesSection: {
    label: string;
    headline: string;
    description: string;
    detailsBtn: string;
    modalAudience: string;
    modalDeliverables: string;
    modalClose: string;
    modalRequest: string;
    services: {
      id: 'training' | 'software' | 'networks' | 'content';
      title: string;
      description: string;
      audience: string;
      deliverables: string[];
    }[];
  };
  visionSection: {
    badge: string;
    quote: string;
    pillars: {
      title: string;
      description: string;
    }[];
  };
  contactSection: {
    badge: string;
    headline: string;
    description: string;
    info: {
      emailLabel: string;
      phoneLabel: string;
      locationLabel: string;
      hoursLabel: string;
      locationValue: string;
      hoursValue: string;
      copy: string;
      copied: string;
    };
    form: {
      fullName: string;
      fullNamePlaceholder: string;
      email: string;
      emailPlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      service: string;
      servicePlaceholder: string;
      message: string;
      messagePlaceholder: string;
      submit: string;
      successTitle: string;
      successDesc: string;
      newMessage: string;
      errors: {
        fullName: string;
        email: string;
        phone: string;
        service: string;
        message: string;
      };
    };
  };
  footer: {
    bio: string;
    quickLinks: string;
    copyright: string;
    rights: string;
    copiedNotice: string;
  };
}

export const TRANSLATIONS: Record<Language, Translations> = {
  ar: {
    nav: {
      about: 'من نحن',
      services: 'خدماتنا',
      vision: 'رؤيتنا',
      contact: 'تواصل معنا',
      startNow: 'ابدأ الآن',
      langToggle: 'English',
    },
    hero: {
      badge: 'خدمات تعليمية وحلول تكنولوجية',
      headline: 'حوّل أفكارك إلى حلول عملية على أرض الواقع',
      description:
        'نُمكّن الأفراد والمؤسسات من خلال برامج تدريبية تطبيقية، وأنظمة برمجية متكاملة، وبنية تحتية تقنية موثوقة تفتح آفاقاً جديدة للنمو والتميز في سوق العمل.',
      servicesBtn: 'خدماتنا',
      contactBtn: 'تواصل معنا',
      cardTitle: 'مسار النمو والتحول الرقمي',
      cardSubtitle: 'من التعلم التطبيقي إلى جاهزية سوق العمل',
      badgeComplete: 'منظومة متكاملة',
      steps: [
        {
          title: 'التعلم والتأهيل العملي',
          description: 'برامج تدريبية موجهة لتطوير المهارات التطبيقية.',
        },
        {
          title: 'الأنظمة البرمجية',
          description: 'تطوير تطبيقات ومواقع وقواعد بيانات مخصصة.',
        },
        {
          title: 'الشبكات والبنية التحتية',
          description: 'تصميم وإدارة شبكات الحاسب وحلول IT.',
        },
        {
          title: 'سوق العمل والحلول العملية',
          description: 'جاهزية حقيقية ومشاريع قابلة للتطبيق.',
        },
      ],
    },
    aboutSection: {
      label: 'من نحن',
      headline: 'نُمكّن الأفراد والشركات بالتعليم العملي والتقنية',
      description:
        'Dinara هي شركة خدمات تعليمية وحلول تكنولوجية مكرسة لمساعدة الأفراد والشركات على التعلم والنمو وتحويل الأفكار إلى حلول عملية قابلة للتطبيق على أرض الواقع.',
      points: [
        'تدريب عملي تطبيقي',
        'أنظمة برمجية وحلول IT مخصصة',
        'جاهزية حقيقية لسوق العمل',
      ],
      cards: {
        educationTitle: 'التعليم والتدريب المهني',
        educationSub: 'مناهج تطبيقية تواكب متطلبات المؤسسات',
        programmingTitle: 'البرمجة والتطوير',
        programmingSub: 'تطبيقات ويب وهواتف ذكية وأنظمة مؤسسية',
        infrastructureTitle: 'البنية التحتية',
        infrastructureSub: 'شبكات مستقرة وحلول تقنية عالية الاعتمادية',
      },
    },
    servicesSection: {
      label: 'خدماتنا',
      headline: 'حلول متكاملة للتعليم والتقنية',
      description:
        'نقدم باقة متخصصة من الخدمات المصممة لتلبية احتياجات الأفراد والمؤسسات التعليمية والشركات.',
      detailsBtn: 'تفاصيل الخدمة',
      modalAudience: 'الفئة المستهدفة',
      modalDeliverables: 'أبرز المخرجات والمسارات',
      modalClose: 'إغلاق',
      modalRequest: 'اطلب هذه الخدمة',
      services: [
        {
          id: 'training',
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
      ],
    },
    visionSection: {
      badge: 'رؤيتنا',
      quote:
        'سد الفجوة بين التعليم والتكنولوجيا وسوق العمل من خلال تقديم خدمات عملية تمكّن الأفراد وتدعم الشركات وتحوّل الأفكار إلى فرص حقيقية.',
      pillars: [
        {
          title: 'التعليم',
          description: 'تطوير مهارات عملية حقيقية تواكب احتياجات العصر الرقمي.',
        },
        {
          title: 'التكنولوجيا',
          description: 'بناء أنظمة برمجية وبنية تحتية تقنية موثوقة وفعالة.',
        },
        {
          title: 'فرص سوق العمل',
          description: 'تمكين الكوادر والشركات من تحقيق نمو مستدام ونتائج ملموسة.',
        },
      ],
    },
    contactSection: {
      badge: 'تواصل معنا',
      headline: 'ابدأ رحلتك مع Dinara',
      description:
        'يسعدنا تواصلك معنا للاستفسار عن برامجنا التدريبية أو طلب استشارة تقنية مخصصة لمؤسستك أو مشروعك.',
      info: {
        emailLabel: 'البريد الإلكتروني',
        phoneLabel: 'رقم الهاتف',
        locationLabel: 'الموقع',
        hoursLabel: 'مواعيد العمل',
        locationValue: 'الرياض، المملكة العربية السعودية',
        hoursValue: 'الأحد – الخميس: 9:00 صباحاً – 5:00 مساءً',
        copy: 'نسخ',
        copied: 'تم النسخ',
      },
      form: {
        fullName: 'الاسم الكامل',
        fullNamePlaceholder: 'أدخل اسمك الكامل',
        email: 'البريد الإلكتروني',
        emailPlaceholder: 'name@example.com',
        phone: 'رقم الهاتف',
        phonePlaceholder: '05xxxxxxxx',
        service: 'الخدمة المطلوبة',
        servicePlaceholder: 'اختر الخدمة المطلوبة',
        message: 'الرسالة',
        messagePlaceholder: 'اكتب تفاصيل استفسارك أو مشروعك هنا...',
        submit: 'إرسال الرسالة',
        successTitle: 'تم استلام رسالتك بنجاح',
        successDesc: 'شكراً لتواصلك مع Dinara،',
        newMessage: 'إرسال رسالة جديدة',
        errors: {
          fullName: 'يرجى إدخال الاسم الكامل.',
          email: 'يرجى إدخال بريد إلكتروني صحيح.',
          phone: 'يرجى إدخال رقم هاتف صحيح.',
          service: 'يرجى اختيار الخدمة المطلوبة.',
          message: 'يرجى كتابة تفاصيل الاستفسار (10 أحرف على الأقل).',
        },
      },
    },
    footer: {
      bio: 'شركة خدمات تعليمية وحلول تكنولوجية مكرسة لتمكين الأفراد والشركات وتحويل الأفكار إلى حلول عملية قابلة للتطبيق.',
      quickLinks: 'روابط سريعة',
      copyright: '© 2025 دينارا للخدمات التعليمية والحلول التقنية. جميع الحقوق محفوظة.',
      rights: 'Dinara Educational Services',
      copiedNotice: 'تم نسخ الرابط',
    },
  },
  en: {
    nav: {
      about: 'About Us',
      services: 'Services',
      vision: 'Vision',
      contact: 'Contact Us',
      startNow: 'Get Started',
      langToggle: 'العربية',
    },
    hero: {
      badge: 'Educational Services & Technical Solutions',
      headline: 'Transform Your Ideas into Real-World Solutions',
      description:
        'We empower individuals and organizations through practical training programs, integrated software systems, and reliable technical infrastructure that open new horizons for growth and excellence.',
      servicesBtn: 'Our Services',
      contactBtn: 'Contact Us',
      cardTitle: 'Growth & Digital Transformation Path',
      cardSubtitle: 'From Practical Learning to Job Market Readiness',
      badgeComplete: 'Integrated Ecosystem',
      steps: [
        {
          title: 'Learning & Practical Training',
          description: 'Targeted training programs to develop applied skills.',
        },
        {
          title: 'Software Systems',
          description: 'Developing custom web apps, mobile apps, and databases.',
        },
        {
          title: 'Networks & Infrastructure',
          description: 'Computer network design, administration, and IT solutions.',
        },
        {
          title: 'Job Market & Practical Solutions',
          description: 'Real readiness and actionable projects.',
        },
      ],
    },
    aboutSection: {
      label: 'About Us',
      headline: 'Empowering Individuals & Businesses Through Practical Tech & Education',
      description:
        'Dinara is an educational services and technology solutions company dedicated to helping individuals and organizations learn, grow, and turn ideas into practical real-world solutions.',
      points: [
        'Applied Practical Training',
        'Custom Software & IT Solutions',
        'True Job Market Readiness',
      ],
      cards: {
        educationTitle: 'Education & Professional Training',
        educationSub: 'Applied curricula meeting institutional requirements',
        programmingTitle: 'Software & Development',
        programmingSub: 'Web apps, mobile apps, and enterprise systems',
        infrastructureTitle: 'Infrastructure',
        infrastructureSub: 'Stable networks and highly reliable tech solutions',
      },
    },
    servicesSection: {
      label: 'Our Services',
      headline: 'Integrated Solutions for Education & Technology',
      description:
        'We offer specialized services designed to meet the needs of individuals, educational institutions, and enterprises.',
      detailsBtn: 'Service Details',
      modalAudience: 'Target Audience',
      modalDeliverables: 'Key Deliverables & Paths',
      modalClose: 'Close',
      modalRequest: 'Request This Service',
      services: [
        {
          id: 'training',
          title: 'Training & Education',
          description:
            'Organizing and delivering training courses, educational and professional development programs, and developing practical skills for students, graduates, and job seekers.',
          audience: 'Students, graduates, job seekers, and corporate teams',
          deliverables: [
            'Applied training programs based on real-world projects',
            'Professional and technical qualification paths aligned with the market',
            'Specialized workshops to enhance workforce efficiency in companies',
          ],
        },
        {
          id: 'software',
          title: 'Software & App Development',
          description:
            'Designing and developing websites, mobile apps, electronic systems, and databases, delivering custom software solutions tailored for individuals and businesses.',
          audience: 'Startups, educational institutions, and commercial sectors',
          deliverables: [
            'Responsive and fast websites and web platforms',
            'Mobile applications and integrated administrative dashboards',
            'Database design, management, and system API integration',
          ],
        },
        {
          id: 'networks',
          title: 'Networks & IT Solutions',
          description:
            'Designing and executing computer networks and internet infrastructure, configuring network hardware, and providing management and maintenance services.',
          audience: 'Offices, companies, training centers, and institutions',
          deliverables: [
            'Planning and execution of computer networks and connectivity infrastructure',
            'Configuration of routers, switches, security systems, and networks',
            'Periodic management, maintenance contracts, and reliable tech support',
          ],
        },
        {
          id: 'content',
          title: 'Digital Content Production',
          description:
            'Creating graphic designs and advertising materials, producing educational and marketing videos, and developing audiovisual content, digital reports, and presentations.',
          audience: 'Educational institutions, brands, and program creators',
          deliverables: [
            'Visual identity design, advertising materials, and publications',
            'Production and editing of educational and marketing videos',
            'Preparation of professional presentations and digital reports',
          ],
        },
      ],
    },
    visionSection: {
      badge: 'Our Vision',
      quote:
        'Bridging the gap between education, technology, and the job market by delivering practical services that empower individuals, support companies, and turn ideas into real opportunities.',
      pillars: [
        {
          title: 'Education',
          description: 'Developing genuine practical skills aligned with the digital age.',
        },
        {
          title: 'Technology',
          description: 'Building reliable and efficient software systems and technical infrastructure.',
        },
        {
          title: 'Job Market Opportunities',
          description: 'Empowering talent and businesses to achieve sustainable growth and tangible results.',
        },
      ],
    },
    contactSection: {
      badge: 'Contact Us',
      headline: 'Start Your Journey with Dinara',
      description:
        'We are delighted to hear from you for inquiries about our training programs or requests for custom technical consulting.',
      info: {
        emailLabel: 'Email Address',
        phoneLabel: 'Phone Number',
        locationLabel: 'Location',
        hoursLabel: 'Working Hours',
        locationValue: 'Riyadh, Kingdom of Saudi Arabia',
        hoursValue: 'Sunday – Thursday: 9:00 AM – 5:00 PM',
        copy: 'Copy',
        copied: 'Copied',
      },
      form: {
        fullName: 'Full Name',
        fullNamePlaceholder: 'Enter your full name',
        email: 'Email Address',
        emailPlaceholder: 'name@example.com',
        phone: 'Phone Number',
        phonePlaceholder: '+966 50 000 0000',
        service: 'Requested Service',
        servicePlaceholder: 'Select required service',
        message: 'Message',
        messagePlaceholder: 'Write your inquiry or project details here...',
        submit: 'Send Message',
        successTitle: 'Message Received Successfully',
        successDesc: 'Thank you for contacting Dinara,',
        newMessage: 'Send New Message',
        errors: {
          fullName: 'Please enter your full name.',
          email: 'Please enter a valid email address.',
          phone: 'Please enter a valid phone number.',
          service: 'Please select a requested service.',
          message: 'Please write your inquiry details (at least 10 characters).',
        },
      },
    },
    footer: {
      bio: 'Educational services and technology solutions company dedicated to empowering individuals and businesses to turn ideas into practical solutions.',
      quickLinks: 'Quick Links',
      copyright: '© 2025 Dinara Educational Services & Tech Solutions. All rights reserved.',
      rights: 'Dinara Educational Services',
      copiedNotice: 'Link copied',
    },
  },
};
