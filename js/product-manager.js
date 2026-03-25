/**
 * AIWork 产品管理系统
 * 支持：分类管理、版本管理、多币种价格、产品展示
 */

// 产品数据
const PRODUCTS = [
  {
    id: 'ai-painter',
    icon: '🎨',
    category: 'image',
    versions: ['basic', 'pro', 'enterprise'],
    versionsHistory: [
      { version: '3.2.1', date: '2026-03-01', log: '优化图像生成速度，提升30%性能' },
      { version: '3.2.0', date: '2026-02-15', log: '新增4K超清模式，支持更多风格' },
      { version: '3.1.0', date: '2026-01-20', log: '增加中文提示词优化功能' },
      { version: '3.0.0', date: '2025-12-01', log: '全新UI界面，性能大幅提升' }
    ],
    showcase: {
      images: [
        'https://images.unsplash.com/photo-1686191128892-3b37add4c844?w=800',
        'https://images.unsplash.com/photo-1686191128892-3b37add4c844?w=800',
        'https://images.unsplash.com/photo-1686191128892-3b37add4c844?w=800'
      ],
      video: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
      features: [
        '基于Stable Diffusion XL技术',
        '支持4K超清图像生成',
        '100+预设艺术风格',
        '精准控制画面构图',
        '中文提示词优化',
        '批量生成模式'
      ]
    }
  },
  {
    id: 'writing-assistant',
    icon: '📝',
    category: 'text',
    versions: ['basic', 'pro', 'enterprise'],
    versionsHistory: [
      { version: '2.5.0', date: '2026-02-28', log: '新增多语言翻译功能' },
      { version: '2.4.0', date: '2026-02-01', log: '优化长文章处理能力' },
      { version: '2.3.0', date: '2026-01-10', log: '增加专业领域适配' }
    ],
    showcase: {
      images: [
        'https://images.unsplash.com/photo-1686191128892-3b37add4c844?w=800',
        'https://images.unsplash.com/photo-1686191128892-3b37add4c844?w=800'
      ],
      video: '',
      features: [
        '强大的自然语言处理',
        '多语言支持（10+语言）',
        '专业领域内容适配',
        '语气风格自由调节',
        '文章摘要与改写',
        'SEO优化建议'
      ]
    }
  },
  {
    id: 'data-expert',
    icon: '📊',
    category: 'data',
    versions: ['basic', 'pro', 'enterprise'],
    versionsHistory: [
      { version: '1.8.0', date: '2026-03-05', log: '新增预测分析模块' },
      { version: '1.7.0', date: '2026-02-10', log: '优化可视化图表渲染' }
    ],
    showcase: {
      images: [
        'https://images.unsplash.com/photo-1686191128892-3b37add4c844?w=800'
      ],
      video: '',
      features: [
        'AI驱动的数据分析',
        '拖拽式操作界面',
        '实时数据同步',
        '50+图表模板',
        '智能洞察发现',
        '自动报表生成'
      ]
    }
  },
  {
    id: 'voice-master',
    icon: '🎙️',
    category: 'audio',
    versions: ['basic', 'pro', 'enterprise'],
    versionsHistory: [
      { version: '2.1.0', date: '2026-02-20', log: '新增200+音色选择' }
    ],
    showcase: {
      images: [],
      video: '',
      features: [
        '逼真语音合成技术',
        '200+音色选择',
        '情感语调调节',
        '批量音频生成',
        '多语言支持',
        '背景音乐合成'
      ]
    }
  },
  {
    id: 'video-editor',
    icon: '🎬',
    category: 'video',
    versions: ['basic', 'pro', 'enterprise'],
    versionsHistory: [],
    showcase: {
      images: [],
      video: '',
      features: [
        '智能视频剪辑',
        '自动识别精彩片段',
        '字幕自动生成',
        '特效模板库',
        '多平台适配导出',
        '协作评论功能'
      ]
    }
  },
  {
    id: 'image-enhancer',
    icon: '🔍',
    category: 'image',
    versions: ['basic', 'pro', 'enterprise'],
    versionsHistory: [],
    showcase: {
      images: [],
      video: '',
      features: [
        '4倍无损放大',
        '智能降噪处理',
        '老照片修复',
        '模糊图片清晰化',
        '色彩增强优化',
        '一键批量处理'
      ]
    }
  },
  {
    id: 'chatbot',
    icon: '🤖',
    category: 'text',
    versions: ['basic', 'pro', 'enterprise'],
    versionsHistory: [],
    showcase: {
      images: [],
      video: '',
      features: [
        '企业级智能客服',
        '多渠道接入',
        '知识库管理',
        '人工无缝切换',
        '7×24小时在线',
        '数据分析报表'
      ]
    }
  },
  {
    id: 'pdf-assistant',
    icon: '📄',
    category: 'text',
    versions: ['basic', 'pro', 'enterprise'],
    versionsHistory: [],
    showcase: {
      images: [],
      video: '',
      features: [
        'PDF精准解析',
        '内容智能问答',
        '摘要自动生成',
        '多语言翻译',
        '批量处理支持',
        '格式完美保留'
      ]
    }
  },
  {
    id: 'market-predictor',
    icon: '🎯',
    category: 'data',
    versions: ['basic', 'pro', 'enterprise'],
    versionsHistory: [],
    showcase: {
      images: [],
      video: '',
      features: [
        '机器学习预测',
        '多维度趋势分析',
        '实时数据更新',
        '自定义预测模型',
        '可视化报告',
        'API接口支持'
      ]
    }
  }
];

// 产品管理类
class ProductManager {
  constructor() {
    this.products = PRODUCTS;
    this.currentFilter = 'all';
    this.currentLang = 'zh-CN';
  }

  // 获取所有产品
  getAllProducts() {
    return this.products;
  }

  // 按分类获取产品
  getProductsByCategory(category) {
    if (category === 'all') {
      return this.products;
    }
    return this.products.filter(p => p.category === category);
  }

  // 获取单个产品
  getProduct(id) {
    return this.products.find(p => p.id === id);
  }

  // 获取产品名称（多语言）
  getProductName(productId) {
    const names = {
      'zh-CN': {
        'ai-painter': 'AI绘画大师 Pro',
        'writing-assistant': '智能写作助手',
        'data-expert': '数据洞察专家',
        'voice-master': '语音合成大师',
        'video-editor': 'AI视频剪辑师',
        'image-enhancer': '图像修复增强器',
        'chatbot': '智能客服机器人',
        'pdf-assistant': 'PDF文档助手',
        'market-predictor': '市场预测大师'
      },
      'en': {
        'ai-painter': 'AI Painter Pro',
        'writing-assistant': 'Smart Writing Assistant',
        'data-expert': 'Data Insights Expert',
        'voice-master': 'Voice Synthesis Master',
        'video-editor': 'AI Video Editor',
        'image-enhancer': 'Image Enhancer Pro',
        'chatbot': 'Smart Chatbot',
        'pdf-assistant': 'PDF Assistant',
        'market-predictor': 'Market Predictor'
      },
      'ja': {
        'ai-painter': 'AIペインティングプロ',
        'writing-assistant': 'スマート文章アシスタント',
        'data-expert': 'データインサイト',
        'voice-master': '音声合成マスター',
        'video-editor': 'AI動画編集者',
        'image-enhancer': '画像修復エンハンサー',
        'chatbot': 'スマートチャットボット',
        'pdf-assistant': 'PDFアシスタント',
        'market-predictor': '市場予測マスター'
      },
      'ko': {
        'ai-painter': 'AI 페인터 프로',
        'writing-assistant': '스마트 글쓰기 도우미',
        'data-expert': '데이터 인사이트 전문가',
        'voice-master': '음성 합성 마스터',
        'video-editor': 'AI 비디오 편집기',
        'image-enhancer': '이미지修復 인핸서',
        'chatbot': '스마트 챗봇',
        'pdf-assistant': 'PDF 어시스턴트',
        'market-predictor': '시장 예측 마스터'
      }
    };
    return names[this.currentLang]?.[productId] || names['zh-CN'][productId] || productId;
  }

  // 获取产品描述（多语言）
  getProductDescription(productId) {
    const descriptions = {
      'zh-CN': {
        'ai-painter': '基于Stable Diffusion XL最新技术，支持4K超清图像生成，精准控制画面构图和风格。',
        'writing-assistant': '强大的自然语言处理引擎，支持文章创作、翻译、摘要等多种文本任务。',
        'data-expert': 'AI驱动的数据分析平台，智能识别数据模式，自动生成可视化报表。',
        'voice-master': '逼真的语音合成技术，支持多种音色和语言，适用于配音、有声读物等场景。',
        'video-editor': '智能视频剪辑平台，自动识别精彩片段，一键生成精彩短视频。',
        'image-enhancer': 'AI图像修复和增强工具，一键提升图片质量，修复老照片。',
        'chatbot': '企业级智能客服解决方案，支持多渠道接入，7×24小时在线服务。',
        'pdf-assistant': '智能PDF处理工具，支持文档解析、内容问答、摘要生成。',
        'market-predictor': '基于机器学习的趋势预测工具，辅助商业决策。'
      },
      'en': {
        'ai-painter': 'Based on Stable Diffusion XL technology, supports 4K image generation with precise control.',
        'writing-assistant': 'Powerful NLP engine supporting article creation, translation, summarization and more.',
        'data-expert': 'AI-powered data analysis platform with intelligent pattern recognition.',
        'voice-master': 'Realistic voice synthesis supporting multiple voices and languages.',
        'video-editor': 'Smart video editing platform with automatic highlight detection.',
        'image-enhancer': 'AI image repair and enhancement tool for quality improvement.',
        'chatbot': 'Enterprise-grade smart customer service with multi-channel support.',
        'pdf-assistant': 'Intelligent PDF processing with document parsing and Q&A.',
        'market-predictor': 'ML-powered trend prediction for business decision support.'
      }
    };
    return descriptions[this.currentLang]?.[productId] || descriptions['zh-CN'][productId] || '';
  }

  // 获取分类名称（多语言）
  getCategoryName(category) {
    return i18n.t(`tools.categories.${category}`);
  }

  // 获取版本名称（多语言）
  getVersionName(version) {
    return i18n.t(`tools.versions.${version}`);
  }

  // 设置语言
  setLanguage(lang) {
    this.currentLang = lang;
  }

  // 获取所有分类
  getAllCategories() {
    return ['all', 'image', 'text', 'data', 'audio', 'video', 'other'];
  }
}

// 创建全局实例
const productManager = new ProductManager();

// 导出
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { ProductManager, PRODUCTS };
}
