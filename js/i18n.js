/**
 * AIWork 多语言系统
 * 支持语言：中文、英文、日文、韩文、法文、德文、西班牙文、葡萄牙文、俄文、阿拉伯文
 */

// 语言配置
const LANGUAGES = {
  'zh-CN': { name: '简体中文', nativeName: '简体中文', flag: 'CN', dir: 'ltr' },
  'en': { name: 'English', nativeName: 'English', flag: 'US', dir: 'ltr' },
  'ja': { name: 'Japanese', nativeName: '日本語', flag: 'JP', dir: 'ltr' },
  'ko': { name: 'Korean', nativeName: '한국어', flag: 'KR', dir: 'ltr' },
  'fr': { name: 'French', nativeName: 'Français', flag: 'FR', dir: 'ltr' },
  'de': { name: 'German', nativeName: 'Deutsch', flag: 'DE', dir: 'ltr' },
  'es': { name: 'Spanish', nativeName: 'Español', flag: 'ES', dir: 'ltr' },
  'pt': { name: 'Portuguese', nativeName: 'Português', flag: 'BR', dir: 'ltr' },
  'ru': { name: 'Russian', nativeName: 'Русский', flag: 'RU', dir: 'ltr' },
  'ar': { name: 'Arabic', nativeName: 'العربية', flag: 'SA', dir: 'rtl' }
};

// 翻译数据
const translations = {
  // 中文
  'zh-CN': {
    siteName: 'AIWork',
    siteTagline: 'AI工具平台 | 探索智能未来',
    nav: {
      home: '首页',
      tools: 'AI工具',
      pricing: '定价',
      about: '关于我们',
      contact: '联系我们'
    },
    hero: {
      title: '释放AI的无限潜能',
      subtitle: 'AIWork汇聚顶尖AI工具，让创新触手可及。无论是图像生成、文本处理还是数据分析，我们为您提供一站式解决方案。',
      exploreBtn: '探索工具',
      pricingBtn: '查看定价',
      stats: {
        tools: '精选AI工具',
        users: '活跃用户',
        uptime: '服务可用性'
      }
    },
    features: {
      title: '为什么选择AIWork？',
      subtitle: '我们致力于为您提供最优质、最可靠的AI工具和服务',
      items: {
        efficient: { title: '高效便捷', desc: '一键下载，即刻使用。无需复杂配置，快速将AI能力融入您的工作流程。' },
        secure: { title: '安全可靠', desc: '所有工具经过严格测试和验证，确保安全性和稳定性，保护您的数据隐私。' },
        update: { title: '持续更新', desc: '我们不断更新和优化工具，引入最新AI技术，让您始终站在科技前沿。' },
        pricing: { title: '灵活定价', desc: '多种订阅方案，满足不同需求。无论是个人用户还是企业团队，都能找到适合的选择。' },
        global: { title: '全球访问', desc: '基于全球CDN加速，无论您身在何处，都能享受流畅快速的访问体验。' },
        support: { title: '专业支持', desc: '7×24小时技术支持，有问必答。我们的专业团队随时为您提供帮助。' }
      }
    },
    tools: {
      title: '热门AI工具',
      subtitle: '精选最受欢迎的AI工具，助力您的业务增长',
      viewAll: '查看全部工具',
      learnMore: '了解更多',
      buyNow: '立即购买',
      categories: {
        all: '全部',
        image: '图像生成',
        text: '文本处理',
        data: '数据分析',
        audio: '语音处理',
        video: '视频制作',
        other: '其他'
      },
      versions: {
        basic: '基础版',
        pro: '专业版',
        enterprise: '企业版'
      }
    },
    pricing: {
      title: '灵活定价方案',
      subtitle: '选择最适合您的方案，开启AI赋能之旅',
      plans: {
        free: {
          name: '免费版',
          price: 0,
          period: '永久免费',
          features: [
            '5款基础AI工具',
            '每月100次API调用',
            '标准客服支持',
            '社区论坛访问',
            '基础文档资源'
          ],
          button: '免费开始'
        },
        pro: {
          name: '专业版',
          price: 99,
          period: '适合个人用户',
          popular: '最受欢迎',
          features: [
            '全部50+款AI工具',
            '每月10,000次API调用',
            '优先客服支持',
            '高级工具功能',
            '优先更新体验',
            '技术文档全访问'
          ],
          button: '立即升级'
        },
        enterprise: {
          name: '企业版',
          price: 499,
          period: '适合团队/企业',
          features: [
            '全部50+款AI工具',
            '无限API调用',
            '7×24专属客服',
            '自定义工具集成',
            '团队协作功能',
            '优先技术支持',
            '定制化解决方案'
          ],
          button: '联系销售'
        }
      },
      faq: {
        title: '常见问题',
        trial: { q: '试用期有多长？', a: '专业版提供7天免费试用，企业版提供30天免费试用，让您充分体验各项功能。' },
        upgrade: { q: '如何升级或降级方案？', a: '您可以随时在账户设置中升级或降级方案。升级立即生效，降级将在当前计费周期结束后生效。' },
        payment: { q: '接受哪些支付方式？', a: '我们支持支付宝、微信支付、信用卡、PayPal等多种支付方式，满足全球用户需求。' },
        refund: { q: '是否有退款政策？', a: '我们提供7天无理由退款保证。如果您对服务不满意，可以在购买后7天内申请全额退款。' },
        limit: { q: 'API调用超出限额怎么办？', a: '您可以购买额外的API调用包，或者升级到更高级的方案。我们也会在限额接近时提前通知您。' }
      },
      customTitle: '需要定制方案？',
      customDesc: '我们有专业团队为您量身定制最适合的解决方案',
      customBtn: '联系商务洽谈'
    },
    about: {
      title: '关于我们',
      subtitle: '用AI赋能每一个人，让创新触手可及',
      story: {
        title: '我们的故事',
        p1: 'AIWork诞生于2024年，由一群热爱AI技术的工程师和创业者共同创立。我们的创始团队来自全球顶尖科技公司，拥有丰富的AI研发经验。',
        p2: '我们坚信，人工智能不应该只是大企业的专利，而应该像水和电一样，成为每个人都可以使用的工具。因此，我们致力于打造一个开放、包容的AI工具生态系统。'
      },
      mission: {
        title: '我们的使命',
        desc: '降低AI使用门槛，让每个人都能轻松拥抱人工智能技术，提升工作效率，释放创造力。'
      },
      vision: {
        title: '我们的愿景',
        desc: '成为全球领先的AI工具平台，连接创新者与使用者，构建活跃的AI应用生态系统。'
      },
      values: {
        title: '我们的价值观',
        desc: '用户至上、持续创新、开放合作、责任担当。我们始终把用户需求放在第一位。'
      },
      team: {
        title: '核心团队',
        subtitle: '一群充满激情的AI追梦人',
        members: {
          ceo: '创始人 & CEO',
          cto: 'CTO',
          product: '产品负责人',
          rd: 'AI研发主管'
        }
      },
      timeline: {
        title: '发展历程',
        subtitle: '我们的成长足迹',
        events: {
          start: { date: '2024.01', title: 'AIWork正式成立', desc: '完成种子轮融资，正式启动产品研发' },
          launch: { date: '2024.06', title: '平台正式上线', desc: '首批20款AI工具上线，获得首批1000名用户' },
          grow: { date: '2024.12', title: '用户突破10,000', desc: '平台用户突破10,000人，工具库扩展到50+款' },
          global: { date: '2025.03', title: '开启全球化布局', desc: '支持多语言服务，覆盖全球100+国家和地区' }
        }
      },
      stats: {
        tools: 'AI工具',
        users: '活跃用户',
        countries: '国家覆盖',
        uptime: '服务可用性'
      },
      join: {
        title: '加入我们',
        desc: '无论您是想使用我们的工具，还是想成为我们团队的一员，我们都期待与您相遇。',
        contact: '联系我们',
        explore: '探索工具'
      }
    },
    contact: {
      title: '联系我们',
      subtitle: '有问题或建议？我们随时为您服务',
      form: {
        name: '您的姓名 *',
        email: '电子邮箱 *',
        subject: '咨询主题 *',
        type: '咨询类型 *',
        typeOptions: {
          default: '请选择咨询类型',
          general: '常规咨询',
          technical: '技术支持',
          business: '商务合作',
          feedback: '产品反馈',
          other: '其他'
        },
        message: '您的留言 *',
        messagePlaceholder: '请详细描述您的问题或建议...',
        submit: '提交咨询'
      },
      success: {
        title: '提交成功！',
        message: '感谢您的留言，我们将在24小时内回复您。'
      },
      info: {
        email: { title: '电子邮件', email: 'contact@aiwork.com', note: '工作日24小时内回复' },
        chat: { title: '在线客服', desc: '点击右下角聊天图标', note: '7×24小时即时响应' },
        global: { title: '全球支持', desc: '支持中英日韩等多语言', note: '覆盖100+国家和地区' }
      },
      faq: {
        title: '快速解答',
        subtitle: '一些常见问题的快速答案',
        questions: {
          buy: { q: '如何购买AI工具？', a: '您可以在工具页面选择心仪的工具，然后通过定价页面选择适合您的订阅方案完成购买。我们支持支付宝、微信支付、信用卡等多种支付方式。' },
          limit: { q: '工具使用有数量限制吗？', a: '不同方案有不同的使用额度。免费版每月100次API调用，专业版每月10,000次，企业版无限使用。您可以随时升级方案以获得更多额度。' },
          tech: { q: '如何获取技术支持？', a: '专业版用户享有优先客服支持，企业版用户享有7×24专属技术支持。您可以通过邮件、在线客服或工单系统联系我们。' },
          custom: { q: '可以定制开发吗？', a: '当然可以！我们提供定制化开发服务，可以根据您的特定需求开发专属AI工具。请联系我们的商务团队获取详细方案。' }
        }
      }
    },
    footer: {
      description: '专业的AI工具平台，让智能触手可及。',
      quickLinks: '快速链接',
      support: '支持',
      contact: '联系我们',
      copyright: '让AI服务于每一个人'
    },
    common: {
      loading: '加载中...',
      error: '出错了，请重试',
      noResults: '未找到结果',
      comingSoon: '更多工具即将上线',
      subscribe: '订阅更新通知',
      perMonth: '/月',
      free: '免费'
    },
    demo: {
      title: '准备好开始了吗？',
      desc: '加入AIWork，体验前沿AI技术的强大力量。无论您是个人开发者还是企业用户，我们都能满足您的需求。',
      trial: '免费试用',
      plans: '查看方案'
    },
    product: {
      version: '版本',
      category: '分类',
      price: '价格',
      features: '功能特点',
      download: '下载',
      trial: '试用',
      purchase: '购买',
      versionHistory: '版本历史',
      releaseDate: '发布日期',
      updateLog: '更新日志'
    }
  },

  // 英文
  'en': {
    siteName: 'AIWork',
    siteTagline: 'AI Tools Platform | Explore the Intelligent Future',
    nav: {
      home: 'Home',
      tools: 'AI Tools',
      pricing: 'Pricing',
      about: 'About Us',
      contact: 'Contact'
    },
    hero: {
      title: 'Unleash the Unlimited Potential of AI',
      subtitle: 'AIWork brings together top AI tools to make innovation accessible. Whether it is image generation, text processing, or data analysis, we provide you with one-stop solutions.',
      exploreBtn: 'Explore Tools',
      pricingBtn: 'View Pricing',
      stats: {
        tools: 'AI Tools',
        users: 'Active Users',
        uptime: 'Service Uptime'
      }
    },
    features: {
      title: 'Why Choose AIWork?',
      subtitle: 'We are committed to providing you with the highest quality and most reliable AI tools and services',
      items: {
        efficient: { title: 'Efficient and Convenient', desc: 'One-click download, instant use. No complex configuration needed, quickly integrate AI capabilities into your workflow.' },
        secure: { title: 'Safe and Reliable', desc: 'All tools are strictly tested and verified to ensure safety and stability, protecting your data privacy.' },
        update: { title: 'Continuous Updates', desc: 'We continuously update and optimize tools, introducing the latest AI technologies to keep you at the forefront.' },
        pricing: { title: 'Flexible Pricing', desc: 'Multiple subscription plans to meet different needs. Whether you are an individual or enterprise, you will find the right choice.' },
        global: { title: 'Global Access', desc: 'Powered by global CDN acceleration, wherever you are, you can enjoy smooth and fast access.' },
        support: { title: 'Professional Support', desc: '24/7 technical support. Our professional team is always ready to help you.' }
      }
    },
    tools: {
      title: 'Popular AI Tools',
      subtitle: 'Carefully selected popular AI tools to boost your business growth',
      viewAll: 'View All Tools',
      learnMore: 'Learn More',
      buyNow: 'Buy Now',
      categories: {
        all: 'All',
        image: 'Image Generation',
        text: 'Text Processing',
        data: 'Data Analysis',
        audio: 'Audio Processing',
        video: 'Video Production',
        other: 'Other'
      },
      versions: {
        basic: 'Basic',
        pro: 'Pro',
        enterprise: 'Enterprise'
      }
    },
    pricing: {
      title: 'Flexible Pricing Plans',
      subtitle: 'Choose the plan that suits you best and start your AI journey',
      plans: {
        free: {
          name: 'Free',
          price: 0,
          period: 'Forever Free',
          features: [
            '5 basic AI tools',
            '100 API calls/month',
            'Standard support',
            'Community forum access',
            'Basic documentation'
          ],
          button: 'Get Started'
        },
        pro: {
          name: 'Pro',
          price: 14,
          period: 'For individuals',
          popular: 'Most Popular',
          features: [
            'All 50+ AI tools',
            '10,000 API calls/month',
            'Priority support',
            'Advanced tool features',
            'Early access to updates',
            'Full technical docs'
          ],
          button: 'Upgrade Now'
        },
        enterprise: {
          name: 'Enterprise',
          price: 69,
          period: 'For teams/businesses',
          features: [
            'All 50+ AI tools',
            'Unlimited API calls',
            '24/7 dedicated support',
            'Custom tool integration',
            'Team collaboration',
            'Priority technical support',
            'Customized solutions'
          ],
          button: 'Contact Sales'
        }
      },
      faq: {
        title: 'Frequently Asked Questions',
        trial: { q: 'How long is the trial period?', a: 'Pro plan offers 7-day free trial, Enterprise plan offers 30-day free trial, so you can fully experience all features.' },
        upgrade: { q: 'How to upgrade or downgrade?', a: 'You can upgrade or downgrade anytime in account settings. Upgrades take effect immediately, downgrades take effect after current billing cycle.' },
        payment: { q: 'What payment methods are accepted?', a: 'We support Alipay, WeChat Pay, Credit Card, PayPal and more payment methods to meet global user needs.' },
        refund: { q: 'Is there a refund policy?', a: 'We offer 7-day money-back guarantee. If you are not satisfied, you can apply for a full refund within 7 days of purchase.' },
        limit: { q: 'What if I exceed API limits?', a: 'You can purchase additional API call packages or upgrade to a higher plan. We will also notify you in advance when approaching limits.' }
      },
      customTitle: 'Need a Custom Plan?',
      customDesc: 'Our professional team is ready to tailor the most suitable solution for you',
      customBtn: 'Contact Business'
    },
    about: {
      title: 'About Us',
      subtitle: 'Empowering everyone with AI, making innovation accessible',
      story: {
        title: 'Our Story',
        p1: 'AIWork was founded in 2024 by a group of AI enthusiasts - engineers and entrepreneurs. Our founding team comes from top global tech companies with extensive AI R&D experience.',
        p2: 'We believe AI should not be exclusive to big corporations. Like water and electricity, it should be accessible to everyone. Therefore, we are dedicated to building an open and inclusive AI tools ecosystem.'
      },
      mission: { title: 'Our Mission', desc: 'Lower the barriers to AI, let everyone easily embrace AI technology, improve work efficiency, and unleash creativity.' },
      vision: { title: 'Our Vision', desc: 'Become the world leading AI tools platform, connecting innovators with users, building an active AI application ecosystem.' },
      values: { title: 'Our Values', desc: 'User-first, continuous innovation, open collaboration, responsibility. User needs always come first.' },
      team: {
        title: 'Core Team',
        subtitle: 'A group of passionate AI dreamers',
        members: {
          ceo: 'Founder and CEO',
          cto: 'CTO',
          product: 'Product Lead',
          rd: 'AI R&D Director'
        }
      },
      timeline: {
        title: 'Our Journey',
        subtitle: 'Our growth milestones',
        events: {
          start: { date: 'Jan 2024', title: 'AIWork Founded', desc: 'Completed seed funding, officially started product development' },
          launch: { date: 'Jun 2024', title: 'Platform Launched', desc: 'First 20 AI tools online, gained first 1,000 users' },
          grow: { date: 'Dec 2024', title: '10,000+ Users', desc: 'Platform exceeded 10,000 users, tool library expanded to 50+' },
          global: { date: 'Mar 2025', title: 'Global Expansion', desc: 'Multi-language support, covering 100+ countries and regions' }
        }
      },
      stats: { tools: 'AI Tools', users: 'Active Users', countries: 'Countries', uptime: 'Uptime' },
      join: {
        title: 'Join Us',
        desc: 'Whether you want to use our tools or join our team, we look forward to meeting you.',
        contact: 'Contact Us',
        explore: 'Explore Tools'
      }
    },
    contact: {
      title: 'Contact Us',
      subtitle: 'Have questions or suggestions? We are here to help',
      form: {
        name: 'Your Name *',
        email: 'Email Address *',
        subject: 'Subject *',
        type: 'Inquiry Type *',
        typeOptions: {
          default: 'Select inquiry type',
          general: 'General Inquiry',
          technical: 'Technical Support',
          business: 'Business Cooperation',
          feedback: 'Product Feedback',
          other: 'Other'
        },
        message: 'Your Message *',
        messagePlaceholder: 'Please describe your question or suggestion in detail...',
        submit: 'Submit'
      },
      success: { title: 'Submitted Successfully!', message: 'Thank you for your message. We will respond within 24 hours.' },
      info: {
        email: { title: 'Email', email: 'contact@aiwork.com', note: 'Response within 24 hours on business days' },
        chat: { title: 'Live Chat', desc: 'Click the chat icon at bottom right', note: '24/7 instant response' },
        global: { title: 'Global Support', desc: 'Support in Chinese, English, Japanese, Korean and more', note: 'Covering 100+ countries' }
      },
      faq: {
        title: 'Quick Answers',
        subtitle: 'Quick answers to common questions',
        questions: {
          buy: { q: 'How to purchase AI tools?', a: 'Choose your desired tool on the tools page, then complete purchase through the pricing page. We support Alipay, WeChat Pay, Credit Card, and more.' },
          limit: { q: 'Are there usage limits?', a: 'Different plans have different quotas. Free: 100 API calls/month, Pro: 10,000, Enterprise: unlimited. Upgrade anytime for more.' },
          tech: { q: 'How to get technical support?', a: 'Pro users get priority support, Enterprise users get 24/7 dedicated support. Contact us via email, live chat, or ticket system.' },
          custom: { q: 'Is custom development available?', a: 'Absolutely! We provide custom development services to create exclusive AI tools based on your specific needs. Contact our business team.' }
        }
      }
    },
    footer: {
      description: 'Professional AI tools platform, making intelligence accessible.',
      quickLinks: 'Quick Links',
      support: 'Support',
      contact: 'Contact Us',
      copyright: 'Making AI serve everyone'
    },
    common: {
      loading: 'Loading...',
      error: 'Something went wrong, please try again',
      noResults: 'No results found',
      comingSoon: 'More tools coming soon',
      subscribe: 'Subscribe for Updates',
      perMonth: '/month',
      free: 'Free'
    },
    demo: {
      title: 'Ready to Get Started?',
      desc: 'Join AIWork and experience the power of cutting-edge AI technology. Whether you are an individual developer or enterprise user, we have got you covered.',
      trial: 'Start Free Trial',
      plans: 'View Plans'
    },
    product: {
      version: 'Version',
      category: 'Category',
      price: 'Price',
      features: 'Features',
      download: 'Download',
      trial: 'Trial',
      purchase: 'Purchase',
      versionHistory: 'Version History',
      releaseDate: 'Release Date',
      updateLog: 'Update Log'
    }
  },

  // 日文
  'ja': {
    siteName: 'AIWork',
    siteTagline: 'AIツールプラットフォーム',
    nav: {
      home: 'ホーム',
      tools: 'AIツール',
      pricing: '料金',
      about: '会社概要',
      contact: 'お問い合わせ'
    },
    hero: {
      title: 'AIの無限の可能性を引き出す',
      subtitle: 'AIWorkはトップレベルのAIツールを集め、创新を簡単にアクセス可能にします。',
      exploreBtn: 'ツールを探索',
      pricingBtn: '料金を見る',
      stats: { tools: 'AIツール', users: 'アクティブユーザー', uptime: 'サービス可用性' }
    },
    features: {
      title: 'なぜAIWorkを選ぶのですか？',
      subtitle: '最高品質で信頼できるAIツールとサービスを提供しています',
      items: {
        efficient: { title: '効率的', desc: 'ワンスクリックでダウンロード、即使用。' },
        secure: { title: '安全安心', desc: 'すべてのツールは厳格にテストされています。' },
        update: { title: '継続的更新', desc: '常にツールを更新最適化しています。' },
        pricing: { title: '柔軟な料金', desc: '多様なサブスクリプションをご用意。' },
        global: { title: 'グローバルアクセス', desc: 'グローバルCDNでどこでも高速アクセス。' },
        support: { title: 'プロフェッショナルサポート', desc: '24時間365日対応。' }
      }
    },
    tools: {
      title: '人気のAIツール',
      subtitle: '厳選された人気のAIツール',
      viewAll: 'すべてのツールを見る',
      learnMore: '詳細',
      buyNow: '今すぐ購入',
      categories: { all: 'すべて', image: '画像生成', text: 'テキスト処理', data: 'データ分析', audio: '音声処理', video: '動画制作', other: 'その他' },
      versions: { basic: ' 베이シック', pro: 'プロ', enterprise: 'エンタープライズ' }
    },
    pricing: {
      title: '柔軟な料金プラン',
      subtitle: 'あなたに最適なプランを選んでください',
      plans: {
        free: { name: '無料', price: 0, period: '永久無料', features: ['5つの基本AIツール', '月100回API呼び出し', '標準サポート', 'コミュニティフォーラム', '基本ドキュメント'], button: '始める' },
        pro: { name: 'プロ', price: 14, period: '個人向け', popular: '人気', features: ['全50+AIツール', '月10,000回API呼び出し', '優先サポート', '高度な機能', '優先更新', '全文書アクセス'], button: 'アップグレード' },
        enterprise: { name: 'エンタープライズ', price: 69, period: 'チーム/企業向け', features: ['全50+AIツール', '無制限API呼び出し', '24/7専任サポート', 'カスタム統合', 'チーム協力', '優先技術サポート', 'カスタムソリューション'], button: 'お問い合わせ' }
      },
      faq: { title: 'よくある質問', trial: { q: '試用期間について', a: 'プロ版は7日間無料試用、エンタープライズ版は30日間無料試用を提供しています。' }, upgrade: { q: 'プラン変更', a: 'アカウント設定でいつでもアップグレードまたはダウングレードできます。' }, payment: { q: '支払い方法', a: 'クレジットカード、PayPal、Apple Payなど多様な支払い方法をサポート。' }, refund: { q: '返金ポリシー', a: '7日以内の全額返金保証を提供しています。' }, limit: { q: 'API制限超え', a: '追加のAPIパッケージ購入または上位プランへのアップグレードが可能です。' } },
      customTitle: 'カスタムプランが必要？',
      customDesc: '専門家チームが最適なソリューションをカスタマイズします',
      customBtn: 'ビジネスに連絡'
    },
    about: {
      title: '会社概要',
      subtitle: 'AIで全ての人をパワフルに',
      story: { title: '私たちのストーリー', p1: 'AIWorkは2024年にAI技術愛好のエンジニアと起業家が設立しました。', p2: 'AIは大手企業の専利ではなく、水や電のように誰もが使えるべきだと信じています。' },
      mission: { title: '私たちの使命', desc: 'AIの利用障壁を下げ、誰もが簡単にAI技術を取り入れられるようにします。' },
      vision: { title: '私たちのビジョン', desc: '世界有数のAIツールプラットフォームになります。' },
      values: { title: '私たちの価値観', desc: 'ユーザー第一、持續的イノベーション、オープン協力、責任。' },
      team: { title: 'コアチーム', subtitle: '情熱的なAIドリーマーのチーム', members: { ceo: '創業者 & CEO', cto: 'CTO', product: 'プロダクトリード', rd: 'AI R&D責任者' } },
      timeline: { title: '発展の歴史', subtitle: '私たちの成長の足跡', events: { start: { date: '2024.01', title: 'AIWork設立', desc: 'シードラウンド完了' }, launch: { date: '2024.06', title: 'プラットフォームローンチ', desc: '首批20のAIツール上线' }, grow: { date: '2024.12', title: 'ユーザー10,000人突破', desc: 'ツールライブラリは50+に拡大' }, global: { date: '2025.03', title: 'グローバル展開開始', desc: '100+の国と地域にカバー' } } },
      stats: { tools: 'AIツール', users: 'アクティブユーザー', countries: 'カバー国', uptime: '可用性' },
      join: { title: '私たちに参加', desc: 'ツールを使用したい場合でも、チームに参加したい場合でも、お会いできることを楽しみにしています。', contact: '連絡取る', explore: 'ツールを探索' }
    },
    contact: {
      title: 'お問い合わせ',
      subtitle: 'ご質問やご提案がありますか？',
      form: { name: 'お名前 *', email: 'メールアドレス *', subject: '件名 *', type: 'お問い合わせ種類 *', typeOptions: { default: '種類を選択', general: '一般お問い合わせ', technical: '技術サポート', business: 'ビジネス協力', feedback: '製品フィードバック', other: 'その他' }, message: 'メッセージ *', messagePlaceholder: 'ご質問やご提案を詳しく描述してください...', submit: '送信' },
      success: { title: '送信成功！', message: 'メッセージありがとございます。24時間以内にご連絡いたします。' },
      info: { email: { title: 'メール', email: 'contact@aiwork.com', note: '営業日に24時間以内返信' }, chat: { title: 'オンライン客服', desc: '右下のチャットアイコンをクリック', note: '24時間対応' }, global: { title: 'グローバルサポート', desc: '中日韓等多言語サポート', note: '100+の国と地域をカバー' } },
      faq: { title: 'クイック回答', subtitle: '一般的な質問への素早い回答', questions: { buy: { q: 'AIツール購入方法', a: 'ツールページでツールを選択し、料金ページでサブスクリプションプランを選択して購入を完了します。' }, limit: { q: '利用制限', a: '無料版は月100回API呼び出し、プロ版は10,000回、エンタープライズは無制限です。' }, tech: { q: '技術サポート获取', a: 'プロ版ユーザーは優先サポート、エンタープライズ版ユーザーは24/7専任サポート享有。' }, custom: { q: 'カスタム開発', a: 'もちろん可能です！ビジネスチームにお問い合わせください。' } } }
    },
    footer: { description: 'プロフェッショナルAIツールプラットフォーム', quickLinks: 'クイックリンク', support: 'サポート', contact: 'お問い合わせ', copyright: 'AIは全ての人を提供する' },
    common: { loading: '読み込み中...', error: 'エラーが発生しました', noResults: '結果なし', comingSoon: 'その他のツール即将上线', subscribe: '更新を購読', perMonth: '/月', free: '無料' },
    demo: { title: '始める準備ができましたか？', desc: 'AIWorkに参加し、最先端AI技術の強大な力体験。', trial: '無料試用', plans: 'プランを見る' },
    product: { version: 'バージョン', category: 'カテゴリ', price: '価格', features: '機能特徴', download: 'ダウンロード', trial: '試用', purchase: '購入', versionHistory: 'バージョン履歴', releaseDate: '发布日期', updateLog: '更新ログ' }
  },

  // 韩文
  'ko': {
    siteName: 'AIWork',
    siteTagline: 'AI 도구 플랫폼',
    nav: { home: '홈', tools: 'AI 도구', pricing: '가격', about: '회사 소개', contact: '문의하기' },
    hero: {
      title: 'AI의 무한한 가능성을解锁하세요',
      subtitle: 'AIWork는 최고의 AI 도구를 모아 혁신을 접근 가능하게 합니다。',
      exploreBtn: '도구 탐색',
      pricingBtn: '가격 보기',
      stats: { tools: 'AI 도구', users: '활성 사용자', uptime: '서비스 가용성' }
    },
    features: {
      title: '왜 AIWork인가?',
      subtitle: '최고 품질과 신뢰할 수 있는 AI 도구 및 서비스를 제공하고 있습니다',
      items: {
        efficient: { title: '효율적', desc: '원클릭 다운로드, 즉시 사용.' },
        secure: { title: '안전하고 신뢰할 수 있음', desc: '모든 도구는 엄격하게 테스트되어 있습니다.' },
        update: { title: '지속적인 업데이트', desc: '도구를 지속적으로 업데이트하고 최적화합니다.' },
        pricing: { title: '유연한 가격', desc: '다양한 구독플랜으로 다양한 요구를 충족합니다.' },
        global: { title: '글로벌 액세스', desc: '글로벌 CDN 가속으로 어디서나 빠른 액세스.' },
        support: { title: '전문 지원', desc: '24시간 전문팀이 도움을 드립니다.' }
      }
    },
    tools: {
      title: '인기 AI 도구',
      subtitle: '精心 선정된 인기 AI 도구',
      viewAll: '모든 도구 보기',
      learnMore: '자세히 보기',
      buyNow: '지금 구매',
      categories: { all: '전체', image: '이미지 생성', text: '텍스트 처리', data: '데이터 분석', audio: '오디오 처리', video: '비디오 제작', other: '기타' },
      versions: { basic: '베이직', pro: '프로', enterprise: '엔터프라이즈' }
    },
    pricing: {
      title: '유연한 가격 정책',
      subtitle: '당신에게 가장 적합한 플랜을 선택하세요',
      plans: {
        free: { name: '무료', price: 0, period: '영구 무료', features: ['5가지 기본 AI 도구', '월 100회 API 호출', '표준 지원', '커뮤니티 포럼', '기본 문서'], button: '시작하기' },
        pro: { name: '프로', price: 14, period: '개인용', popular: '인기', features: ['전체 50+ AI 도구', '월 10,000회 API 호출', '우선 지원', '고급 기능', '조기 업데이트', '전체 문서'], button: '업그레이드' },
        enterprise: { name: '엔터프라이즈', price: 69, period: '팀/기업용', features: ['전체 50+ AI 도구', '무제한 API 호출', '24/7 전담 지원', '맞춤형 통합', '팀 협업', '우선 기술 지원', '맞춤 솔루션'], button: '문의하기' }
      },
      faq: { title: '자주 묻는 질문', trial: { q: '체험 기간은?', a: '프로版은 7일 무료 체험, 엔터프라이즈版은 30일 무료 체험을 제공합니다.' }, upgrade: { q: '플랜 변경 방법', a: '계정 설정에서 언제든지 업그레이드 또는 다운그레이드할 수 있습니다.' }, payment: { q: '결제 방법', a: '신용카드, PayPal, Kakao Pay 등 다양한 결제 방법을 지원합니다.' }, refund: { q: '환불 정책', a: '7일 이내 전액 환불 보증을 제공합니다.' }, limit: { q: 'API 제한 초과 시', a: '추가 API 패키지를 구매하거나 상위 플랜으로 업그레이드할 수 있습니다.' } },
      customTitle: '맞춤형 플랜이 필요하세요?',
      customDesc: '전문가 팀이 당신에게 가장 적합한 솔루션을 맞춤화합니다',
      customBtn: '비즈니스 문의'
    },
    about: {
      title: '회사 소개',
      subtitle: 'AI로 모두에게 힘을주고, 혁신을 접근 가능하게',
      story: { title: '우리의 이야기', p1: 'AIWork는 2024년에 AI 기술에 열정을 가진 엔지니어와 기업가들이 설립했습니다.', p2: 'AI는 대기업의 전유물이 아닌 물과 전기처럼 모두가 사용할 수 있어야 한다고 믿습니다.' },
      mission: { title: '우리의 사명', desc: 'AI 사용 장벽을 낮추고, 모두가 쉽게 AI 기술을 받아들여 효율을 높입니다.' },
      vision: { title: '우리의 비전', desc: '세계 유수의 AI 도구 플랫폼이 됩니다.' },
      values: { title: '우리의 가치', desc: '사용자 우선, 지속적인 혁신, 열린 협력, 책임.' },
      team: { title: '핵심 팀', subtitle: '열정적인 AI 드리머들의 팀', members: { ceo: '창업자 & CEO', cto: 'CTO', product: '제품 리더', rd: 'AI R&D 책임자' } },
      timeline: { title: '발전을历程', subtitle: '우리 성장의 발자국', events: { start: { date: '2024.01', title: 'AIWork 설립', desc: '시드 라운드 완료' }, launch: { date: '2024.06', title: '플랫폼 출시', desc: '첫 20개 AI 도구上线' }, grow: { date: '2024.12', title: '사용자 10,000명 돌파', desc: '도구 라이브러리가 50+로 확대' }, global: { date: '2025.03', title: '글로벌 확장 개시', desc: '100+ 국가 및 지역 커버' } } },
      stats: { tools: 'AI 도구', users: '활성 사용자', countries: '커버 국가', uptime: '가용성' },
      join: { title: '함께하세요', desc: '도구를 사용하든 팀에 합류하든, 만나 뵙기를 기대합니다.', contact: '문의하기', explore: '도구 탐색' }
    },
    contact: {
      title: '문의하기',
      subtitle: '질문이나 제안이 있으신가요?',
      form: { name: '이름 *', email: '이메일 *', subject: '제목 *', type: '문의 유형 *', typeOptions: { default: '유형 선택', general: '일반 문의', technical: '기술 지원', business: '비즈니스 협력', feedback: '제품 피드백', other: '기타' }, message: '메시지 *', messagePlaceholder: '질문이나 제안을詳細히 설명해 주세요...', submit: '제출' },
      success: { title: '제출 성공!', message: '메시지 감사합니다. 24시간 이내에 연락드리겠습니다.' },
      info: { email: { title: '이메일', email: 'contact@aiwork.com', note: '영업일 24시간 이내 답변' }, chat: { title: '온라인客服', desc: '오른쪽 하단 챗 아이콘 클릭', note: '24시간 즉각 응답' }, global: { title: '글로벌 지원', desc: '중한일한국어等多국어 지원', note: '100+ 국가 및 지역 커버' } },
      faq: { title: '빠른 답변', subtitle: '일반적인 질문에 대한 빠른 답변', questions: { buy: { q: 'AI 도구 구매 방법', a: '도구 페이지에서 도구를 선택한 후 가격 페이지에서 구독 플랜을 선택하여 구매를 완료합니다.' }, limit: { q: '사용 제한이 있나요?', a: '무료版은 월 100회 API 호출, 프로版은 10,000회, 엔터프라이즈는 무제한입니다.' }, tech: { q: '기술 지원을 받으려면?', a: '프로 사용자는 우선 지원, 엔터프라이즈 사용자는 24/7 전담 지원을享有합니다.' }, custom: { q: '맞춤 개발이 가능하나요?', a: '물론입니다! 비즈니스 팀에 문의해 주세요.' } } }
    },
    footer: { description: '전문 AI 도구 플랫폼', quickLinks: '빠른 링크', support: '지원', contact: '문의하기', copyright: 'AI가 모두에게 봉사하다' },
    common: { loading: '로딩 중...', error: '오류가 발생했습니다', noResults: '결과 없음', comingSoon: '더 많은 도구 곧上线', subscribe: '업데이트 구독', perMonth: '/월', free: '무료' },
    demo: { title: '시작할 준비가 되셨나요?', desc: 'AIWork에 합류하여 최첨단 AI 기술의 힘을 경험하세요.', trial: '무료 체험', plans: '플랜 보기' },
    product: { version: '버전', category: '카테고리', price: '가격', features: '기능', download: '다운로드', trial: '체험', purchase: '구매', versionHistory: '버전 이력', releaseDate: '출시일', updateLog: '업데이트 로그' }
  }
};

// 币种配置（基于美元的汇率）
const CURRENCIES = {
  'zh-CN': { code: 'CNY', symbol: '¥', name: '人民币', rate: 7.2, type: 'cny' },      // 1 USD = 7.2 CNY
  'en': { code: 'USD', symbol: '$', name: 'USD', rate: 1, type: 'usd' },                // 基准
  'ja': { code: 'JPY', symbol: '¥', name: '円', rate: 150, type: 'other', highestRate: 150 },  // 历史最高汇率
  'ko': { code: 'KRW', symbol: '₩', name: '원', rate: 1350, type: 'other', highestRate: 1350 },  // 历史最高汇率
  'fr': { code: 'EUR', symbol: '€', name: 'Euro', rate: 0.92, type: 'other', highestRate: 0.92 }, // 历史最高汇率
  'de': { code: 'EUR', symbol: '€', name: 'Euro', rate: 0.92, type: 'other', highestRate: 0.92 }, // 历史最高汇率
  'es': { code: 'EUR', symbol: '€', name: 'Euro', rate: 0.92, type: 'other', highestRate: 0.92 }, // 历史最高汇率
  'pt': { code: 'BRL', symbol: 'R$', name: 'Real', rate: 5.0, type: 'other', highestRate: 5.0 },  // 历史最高汇率
  'ru': { code: 'RUB', symbol: '₽', name: 'Рубль', rate: 92, type: 'other', highestRate: 92 },    // 历史最高汇率
  'ar': { code: 'USD', symbol: '$', name: 'USD', rate: 1, type: 'usd' }                     // 使用美元
};

// 价格转换状态管理器
class PriceManager {
  constructor() {
    // 基础美元价格（所有价格的基准）
    this.baseUSDPrice = 14; // 默认基准价格
    // 当前显示的币种类型：'cny', 'usd', 'other'
    this.currentDisplayType = 'cny';
    // 当前显示的数值（用于CNY和USD之间切换时保持不变）
    this.displayValue = 0;
  }

  // 设置基础美元价格
  setBasePrice(usdPrice) {
    this.baseUSDPrice = usdPrice;
    return this;
  }

  // 根据目标币种类型获取显示值
  getDisplayPrice(currencyType) {
    const currency = this.getCurrencyByType(currencyType);
    if (!currency) return { value: 0, symbol: '$', code: 'USD' };

    switch (currencyType) {
      case 'cny':
        // 人民币：直接使用汇率换算
        this.currentDisplayType = 'cny';
        this.displayValue = this.baseUSDPrice * currency.rate;
        return {
          value: Math.round(this.displayValue),
          symbol: currency.symbol,
          code: currency.code,
          type: 'cny'
        };

      case 'usd':
        // 美元：保持数值不变，只改变单位
        this.currentDisplayType = 'usd';
        if (this.displayValue === 0) {
          // 首次切换到美元，直接显示美元价格
          this.displayValue = this.baseUSDPrice;
        }
        return {
          value: this.displayValue,
          symbol: currency.symbol,
          code: currency.code,
          type: 'usd'
        };

      case 'other':
        // 其他币种：使用历史最高汇率，确保换算后金额最高
        this.currentDisplayType = 'other';
        // 如果当前显示的是人民币值，先转换为美元（用于基准计算）
        let usdValue = this.baseUSDPrice;
        if (this.displayValue > 0 && this.currentDisplayType !== 'other') {
          // 使用历史最高汇率换算
          usdValue = this.baseUSDPrice;
        }
        const convertedValue = usdValue * currency.highestRate;
        this.displayValue = convertedValue;
        return {
          value: Math.round(convertedValue),
          symbol: currency.symbol,
          code: currency.code,
          type: 'other'
        };

      default:
        return { value: this.baseUSDPrice, symbol: '$', code: 'USD', type: 'usd' };
    }
  }

  // 根据语言获取币种类型
  getCurrencyByType(lang) {
    const currency = CURRENCIES[lang] || CURRENCIES['en'];
    return {
      ...currency,
      type: currency.type || 'other'
    };
  }

  // 格式化价格显示
  formatDisplay(currencyType, lang) {
    const price = this.getDisplayPrice(currencyType);
    const currency = this.getCurrencyByType(lang);

    // 根据币种格式化
    if (currency.code === 'JPY' || currency.code === 'KRW') {
      return `${currency.symbol}${price.value.toLocaleString()}`;
    } else if (currency.code === 'CNY') {
      return `${currency.symbol}${price.value}`;
    } else {
      return `${currency.symbol}${price.value.toFixed(2)}`;
    }
  }
}

// 创建全局价格管理器实例
const priceManager = new PriceManager();

// 基础价格（美元）- 所有国家以此为基准转换
const BASE_PRICES_USD = {
  free: 0,
  basic: 4,
  pro: 14,
  enterprise: 69,
  'ai-painter': { basic: 7, pro: 14, enterprise: 42 },
  'writing-assistant': { basic: 5, pro: 11, enterprise: 28 },
  'data-expert': { basic: 11, pro: 21, enterprise: 56 },
  'voice-master': { basic: 7, pro: 12, enterprise: 35 },
  'video-editor': { basic: 10, pro: 18, enterprise: 49 },
  'image-enhancer': { basic: 4, pro: 8, enterprise: 22 }
};

// 语言管理类
class I18n {
  constructor() {
    this.currentLang = 'zh-CN';
    this.listeners = [];
    this.init();
  }

  init() {
    // 从localStorage读取保存的语言
    const savedLang = localStorage.getItem('aiwork-language');
    if (savedLang && translations[savedLang]) {
      this.currentLang = savedLang;
    } else {
      // 自动检测浏览器语言
      const browserLang = navigator.language;
      if (translations[browserLang]) {
        this.currentLang = browserLang;
      } else if (browserLang.startsWith('zh')) {
        this.currentLang = 'zh-CN';
      } else if (browserLang.startsWith('ja')) {
        this.currentLang = 'ja';
      } else if (browserLang.startsWith('ko')) {
        this.currentLang = 'ko';
      } else {
        this.currentLang = 'en';
      }
    }
  }

  t(key) {
    const keys = key.split('.');
    let value = translations[this.currentLang] || translations['zh-CN'];
    
    for (const k of keys) {
      if (value && typeof value === 'object' && k in value) {
        value = value[k];
      } else {
        // 回退到中文
        value = translations['zh-CN'];
        for (const k2 of keys) {
          if (value && typeof value === 'object' && k2 in value) {
            value = value[k2];
          } else {
            return key;
          }
        }
        break;
      }
    }
    
    return typeof value === 'string' ? value : value;
  }

  setLanguage(lang) {
    if (translations[lang]) {
      this.currentLang = lang;
      localStorage.setItem('aiwork-language', lang);
      this.notifyListeners();
      document.documentElement.lang = lang;
      
      // 更新RTL支持
      if (LANGUAGES[lang] && LANGUAGES[lang].dir === 'rtl') {
        document.documentElement.dir = 'rtl';
      } else {
        document.documentElement.dir = 'ltr';
      }
    }
  }

  getLanguage() {
    return this.currentLang;
  }

  getAvailableLanguages() {
    return Object.keys(LANGUAGES).map(code => ({
      code,
      ...LANGUAGES[code]
    }));
  }

  onLanguageChange(callback) {
    this.listeners.push(callback);
  }

  notifyListeners() {
    this.listeners.forEach(callback => callback(this.currentLang));
  }

  // 获取当前币种
  getCurrency() {
    const currency = CURRENCIES[this.currentLang] || CURRENCIES['en'];
    return {
      ...currency,
      type: currency.type || 'other'
    };
  }

  // 转换价格（应用新的换算逻辑）
  convertPrice(priceInUSD) {
    const currency = this.getCurrency();
    
    switch (currency.type) {
      case 'cny':
        // 人民币：直接使用汇率换算
        return priceInUSD * currency.rate;
      
      case 'usd':
        // 美元：数值保持不变
        return priceInUSD;
      
      case 'other':
        // 其他币种：使用历史最高汇率
        return priceInUSD * (currency.highestRate || currency.rate);
      
      default:
        return priceInUSD;
    }
  }

  // 格式化价格显示
  formatPrice(priceInUSD) {
    const price = this.convertPrice(priceInUSD);
    const currency = this.getCurrency();
    
    // 根据币种格式化
    if (currency.code === 'JPY' || currency.code === 'KRW') {
      return `${currency.symbol}${Math.round(price).toLocaleString()}`;
    } else if (currency.code === 'CNY') {
      return `${currency.symbol}${Math.round(price)}`;
    } else {
      return `${currency.symbol}${price.toFixed(2)}`;
    }
  }

  // 获取当前显示的币种类型
  getCurrencyType() {
    return this.getCurrency().type;
  }
}

// 创建全局实例
const i18n = new I18n();

// 导出
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { i18n, LANGUAGES, CURRENCIES, translations, BASE_PRICES_USD };
}
