
import { Service, PortfolioItem, VideoItem } from './types';

export const HERO_SLIDES = [
  {
    id: 0,
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=2000',
    alt: 'Digital Excellence & Technology'
  },
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=2000',
    alt: 'High Tech Setup'
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=2000',
    alt: 'Creative Team Strategy'
  },
  {
    id: 3,
    image: 'https://images.unsplash.com/photo-1535378437327-b71494663f80?auto=format&fit=crop&q=80&w=2000',
    alt: 'Future Vision Neon'
  },
  {
    id: 4,
    image: 'https://images.unsplash.com/photo-1478737270239-2f02b77ac6d5?auto=format&fit=crop&q=80&w=2000',
    alt: 'Professional Audio Production'
  }
];

export const SERVICES: Service[] = [
  {
    id: 'audio',
    title: 'الإنتاج الصوتي الفاخر',
    description: 'أغاني بأسماء خاصة، مواويل عتابا، وهندسة صوتية احترافية تليق بمناسباتكم السعيدة.',
    price: '10$',
    icon: '🎙️',
  },
  {
    id: 'photo',
    title: 'تعديل الصور (فاشن)',
    description: 'تحويل الصور الشخصية إلى بوسترات سينمائية وتعديل الملامح والملابس بأسلوب الموديل العالمي.',
    price: '2$ / 5 صور',
    icon: '💎',
    badge: 'الأكثر طلباً',
  },
  {
    id: 'video',
    title: 'مونتاج فيديو (Motion)',
    description: 'صناعة فيديوهات تيك توك وريلز احترافية مع تأثيرات بصرية وانتقالات تجذب الملايين.',
    price: '4$',
    icon: '🎬',
  },
  {
    id: 'web',
    title: 'هوية بصرية ومواقع',
    description: 'بناء حضورك الرقمي من الصفر. شعارات، مواقع إلكترونية، وإدارة صفحات التواصل الاجتماعي.',
    price: 'اتفاق خاص',
    icon: '🌐',
    badge: 'جديد',
  },
];

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 0,
    category: 'برمجة وتطوير ويب',
    title: 'موقع حلبي للخدمات (النسخة الرسمية)',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    moreImages: [
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?auto=format&fit=crop&q=80&w=600',
    ]
  },
  {
    id: 1,
    category: 'تعديل فاشن',
    title: 'جلسة تصوير شتوية - دمشق',
    image: 'https://images.unsplash.com/photo-1539109132314-34a936ee5586?auto=format&fit=crop&q=80&w=600',
    moreImages: [
      'https://images.unsplash.com/photo-1490481651871-ab68de25d43d?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&q=80&w=600',
    ]
  },
  {
    id: 2,
    category: 'مونتاج فيديو',
    title: 'برومو مطعم شرقي',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80&w=600',
    moreImages: [
      'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&q=80&w=600',
    ]
  },
  {
    id: 3,
    category: 'هوية بصرية',
    title: 'براند أزياء "حلبي"',
    image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&q=80&w=600',
    moreImages: [
      'https://images.unsplash.com/photo-1558769132-cb1aea458c5e?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&q=80&w=600',
    ]
  },
  {
    id: 4,
    category: 'تصميم ويب',
    title: 'منصة بيع عقارات',
    image: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?auto=format&fit=crop&q=80&w=600',
    moreImages: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=400',
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
    ]
  },
  {
    id: 5,
    category: 'تطبيقات موبايل',
    title: 'تطبيق توصيل طلبات - سوريا',
    image: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=600',
    moreImages: [
      'https://images.unsplash.com/photo-1551650975-87deedd944c3?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1555421689-d68471e189f2?auto=format&fit=crop&q=80&w=600',
    ]
  },
  {
    id: 6,
    category: 'تسويق رقمي',
    title: 'حملة إعلانية لشركة عقارات',
    image: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80&w=600',
    moreImages: [
      'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600',
    ]
  },
  {
    id: 7,
    category: 'تصميم جرافيك',
    title: 'بوسترات سوشيال ميديا احترافية',
    image: 'https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&q=80&w=600',
    moreImages: [
      'https://images.unsplash.com/photo-1611162616475-46b635cb6868?auto=format&fit=crop&q=80&w=600',
      'https://images.unsplash.com/photo-1562577309-4932fdd64cd1?auto=format&fit=crop&q=80&w=600',
    ]
  },
  {
    id: 8,
    category: 'هوية بصرية',
    title: 'تغليف منتجات قهوة مختصة',
    image: 'https://images.unsplash.com/photo-1559526323-cb2f2fe2591b?auto=format&fit=crop&q=80&w=600',
    moreImages: [
      'https://images.unsplash.com/photo-1610632380989-680fe40816c6?auto=format&fit=crop&q=80&w=600',
    ]
  },
  {
    id: 9,
    category: 'تصميم داخلي',
    title: 'تصميم ديكور مكتب هندسي',
    image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=600',
    moreImages: [
      'https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&q=80&w=600',
    ]
  },
  {
    id: 10,
    category: 'إدارة سوشيال ميديا',
    title: 'خطة محتوى لمركز تجميل',
    image: 'https://images.unsplash.com/photo-1560750588-73207b1ef5b8?auto=format&fit=crop&q=80&w=600',
    moreImages: [
      'https://images.unsplash.com/photo-1522337660859-02fbefca4702?auto=format&fit=crop&q=80&w=600',
    ]
  },
  {
    id: 11,
    category: 'تطبيقات',
    title: 'تطبيق تعليمي للأطفال',
    image: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&q=80&w=600',
    moreImages: [
      'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=600',
    ]
  }
];

export const VIDEO_ITEMS: VideoItem[] = [
  {
    id: 0,
    category: 'الرسمي',
    title: 'فيديو إطلاق موقع حلبي للخدمات',
    thumbnail: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&q=80&w=800',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    duration: '1:00',
    views: 'جديد',
    likes: 'Top'
  },
  {
    id: 1,
    category: 'إعلان سيارات',
    title: 'مرسيدس بنز - الفخامة المطلقة',
    thumbnail: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=600',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerJoyrides.mp4',
    duration: '0:30',
    views: '1.2M',
    likes: '45k'
  },
  {
    id: 2,
    category: 'مجوهرات وساعات',
    title: 'رولكس - دقة الزمان',
    thumbnail: 'https://images.unsplash.com/photo-1587836374828-4dbafa94cf0e?auto=format&fit=crop&q=80&w=600',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerBlazes.mp4',
    duration: '0:45',
    views: '850k',
    likes: '32k'
  },
  {
    id: 3,
    category: 'عقارات فاخرة',
    title: 'فيلا الأحلام - دبي',
    thumbnail: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=600',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4',
    duration: '1:00',
    views: '2.5M',
    likes: '120k'
  },
  {
    id: 4,
    category: 'مطاعم وكافيهات',
    title: 'مذاق الشرق الأصيل',
    thumbnail: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&q=80&w=600',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerFun.mp4',
    duration: '0:15',
    views: '500k',
    likes: '15k'
  },
  {
    id: 5,
    category: 'تطبيقات وشركات ناشئة',
    title: 'تطبيق توصيل - انموشن',
    thumbnail: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?auto=format&fit=crop&q=80&w=600',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/ElephantsDream.mp4',
    duration: '0:30',
    views: '900k',
    likes: '28k'
  },
  {
    id: 6,
    category: 'أزياء وموضة',
    title: 'كوليكشن الشتاء 2025',
    thumbnail: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&q=80&w=600',
    videoUrl: 'https://storage.googleapis.com/gtv-videos-bucket/sample/TearsOfSteel.mp4',
    duration: '0:45',
    views: '1.8M',
    likes: '95k'
  }
];

export interface ProjectUpdate {
  id: number;
  type: string;
  title: string;
  date: string;
  image: string;
}

export const RECENT_UPDATES: ProjectUpdate[] = [
  {
    id: 0,
    type: 'تحديث ذكي',
    title: 'إطلاق مختبر حلبي للذكاء الاصطناعي (AI Lab)',
    date: 'الآن',
    image: 'https://images.unsplash.com/photo-1620712943543-bcc4628c71d0?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 1,
    type: 'فيديو',
    title: 'فيديو ترويجي لشركة سياحة في اللاذقية',
    date: 'أمس',
    image: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=400',
  },
  {
    id: 2,
    type: 'تصوير',
    title: 'تعديل 50 صورة لصالح متجر إلكتروني',
    date: 'منذ 3 أيام',
    image: 'https://images.unsplash.com/photo-1542038784456-1ea8e935640e?auto=format&fit=crop&q=80&w=400',
  },
];
