/**
 * =====================================================================
 * ADITYA SHARMA — CENTRAL SITE CONFIGURATION
 * Update images, video embeds, book distribution URL, email contact,
 * and resource directory settings here without touching layout code.
 * =====================================================================
 */
window.SITE_CONFIG = {
  profile: {
    name: 'Aditya Sharma',
    alias: 'Aadii',
    // Set to your actual portrait path, e.g. './assets/aditya-portrait.jpg'
    portraitImageUrl: '',
    portraitAlt: 'Portrait of Aditya Sharma'
  },

  contact: {
    // Set your contact email when ready, e.g. 'hello@yourdomain.com'
    email: '',
    youtubeUrl: 'https://www.youtube.com/@aadiixt',
    instagramUrl: 'https://www.instagram.com/aadiixt/'
  },

  book: {
    title: 'The Velvet Control',
    // Set to your actual cover image path, e.g. './assets/velvet-control-cover.jpg'
    coverImageUrl: '',
    coverAlt: 'Cover of The Velvet Control by Aditya Sharma',
    // Set your private distribution link here when ready
    distributionUrl: '',
    buttonLabel: 'Access Book Link'
  },

  /**
   * Modular Content Creation Showcase
   * - Add YouTube video IDs (e.g. youtubeId: 'dQw4w9WgXcQ') to render actual embeds.
   * - Or supply thumbnailUrl + url to link directly to specific YouTube videos / Instagram reels.
   * - Leave youtubeId/thumbnailUrl blank to display clean editorial channel frames linking to @aadiixt.
   */
  contentShowcase: [
    {
      slot: '01',
      platform: 'YouTube',
      focus: 'Pharmacology & MBBS Study',
      label: 'Channel Archive — @aadiixt',
      url: 'https://www.youtube.com/@aadiixt',
      youtubeId: '',
      thumbnailUrl: ''
    },
    {
      slot: '02',
      platform: 'Instagram',
      focus: 'MBBS Life & Short-Form Reels',
      label: 'Reels & Visual Notes — @aadiixt',
      url: 'https://www.instagram.com/aadiixt/',
      youtubeId: '',
      thumbnailUrl: ''
    },
    {
      slot: '03',
      platform: 'YouTube',
      focus: 'NEET Strategy & Student Guidance',
      label: 'Featured Slot — Configurable',
      url: 'https://www.youtube.com/@aadiixt',
      youtubeId: '',
      thumbnailUrl: ''
    },
    {
      slot: '04',
      platform: 'Instagram',
      focus: 'Cinematography & Editing Experiments',
      label: 'Creative Reel Slot — Configurable',
      url: 'https://www.instagram.com/aadiixt/',
      youtubeId: '',
      thumbnailUrl: ''
    }
  ],

  /**
   * COMPLETE MBBS RESOURCE DIRECTORY (12 Exact Destinations)
   */
  resources: {
    categories: [
      {
        id: 'free-books',
        title: 'Free MBBS Book PDFs',
        subtitle: 'Eight subject collections curated for MBBS students.',
        accessType: 'Free'
      },
      {
        id: 'premium-lectures',
        title: 'Premium Coaching Lectures',
        subtitle: 'Year-wise structured MBBS coaching lecture collections.',
        accessType: 'Premium'
      },
      {
        id: 'important-topics',
        title: 'Important Topics',
        subtitle: 'Essential high-yield MBBS topics directory.',
        accessType: 'Directory'
      }
    ],

    items: [
      // A. FREE MBBS BOOK PDFs (8)
      {
        id: 'anatomy',
        code: '01',
        title: 'Anatomy',
        category: 'free-books',
        badge: 'Free',
        subtitle: 'Free MBBS Book PDFs',
        url: 'https://topmate.io/teamxt/2378710',
        accent: '#FB4C1E',
        icon: 'anatomy'
      },
      {
        id: 'physiology',
        code: '02',
        title: 'Physiology',
        category: 'free-books',
        badge: 'Free',
        subtitle: 'Free MBBS Book PDFs',
        url: 'https://topmate.io/teamxt/2378353',
        accent: '#D93A0E',
        icon: 'physiology'
      },
      {
        id: 'biochemistry',
        code: '03',
        title: 'Biochemistry',
        category: 'free-books',
        badge: 'Free',
        subtitle: 'Free MBBS Book PDFs',
        url: 'https://topmate.io/teamxt/2378360',
        accent: '#0B0B0D',
        icon: 'biochemistry'
      },
      {
        id: 'pharmacology',
        code: '04',
        title: 'Pharmacology',
        category: 'free-books',
        badge: 'Free',
        subtitle: 'Free MBBS Book PDFs',
        url: 'https://peerseek.io/medico_coded/products/30lfxf/free-pharmacology-books-for-medical-students',
        accent: '#FB4C1E',
        icon: 'pharmacology'
      },
      {
        id: 'psm',
        code: '05',
        title: 'PSM',
        category: 'free-books',
        badge: 'Free',
        subtitle: 'Free MBBS Book PDFs',
        url: 'https://peerseek.io/medico_coded/products/7xkcmh/free-psm-books-for-medical-students',
        accent: '#D93A0E',
        icon: 'psm'
      },
      {
        id: 'fmt',
        code: '06',
        title: 'Forensic Medicine (FMT)',
        category: 'free-books',
        badge: 'Free',
        subtitle: 'Free MBBS Book PDFs',
        url: 'https://peerseek.io/medico_coded/products/9hg2t3/free-fmt-books-for-medical-students',
        accent: '#0B0B0D',
        icon: 'fmt'
      },
      {
        id: 'ophthalmology',
        code: '07',
        title: 'Ophthalmology',
        category: 'free-books',
        badge: 'Free',
        subtitle: 'Free MBBS Book PDFs',
        url: 'https://peerseek.io/medico_coded/products/Cnwgdt/free-ophthalmology-books-for-medical-students',
        accent: '#FB4C1E',
        icon: 'ophthalmology'
      },
      {
        id: 'ent',
        code: '08',
        title: 'ENT',
        category: 'free-books',
        badge: 'Free',
        subtitle: 'Free MBBS Book PDFs',
        url: 'https://peerseek.io/medico_coded/products/2pyk0m/free-ent-books-for-medical-students',
        accent: '#D93A0E',
        icon: 'ent'
      },

      // B. PREMIUM COACHING LECTURES (3)
      {
        id: 'first-year-mbbs',
        code: '09',
        title: 'First Year MBBS',
        category: 'premium-lectures',
        badge: 'Premium',
        subtitle: 'Premium Coaching Lectures',
        url: 'https://simp.ly/p/lhv26r',
        accent: '#FB4C1E',
        icon: 'lecture'
      },
      {
        id: 'second-year-mbbs',
        code: '10',
        title: 'Second Year MBBS',
        category: 'premium-lectures',
        badge: 'Premium',
        subtitle: 'Premium Coaching Lectures',
        url: 'https://simp.ly/p/Mv44tM',
        accent: '#D93A0E',
        icon: 'lecture'
      },
      {
        id: 'third-year-mbbs',
        code: '11',
        title: 'Third Year MBBS',
        category: 'premium-lectures',
        badge: 'Premium',
        subtitle: 'Premium Coaching Lectures',
        url: 'https://simp.ly/p/qcCklG',
        accent: '#0B0B0D',
        icon: 'lecture'
      },

      // C. IMPORTANT TOPICS (1)
      {
        id: 'important-mbbs-topics',
        code: '12',
        title: 'Important MBBS Topics',
        category: 'important-topics',
        badge: 'Topics',
        subtitle: 'Important Topics',
        url: 'https://linktr.ee/thembbslectures',
        accent: '#FB4C1E',
        icon: 'topics'
      }
    ]
  }
};
