// AIWork Website Main JavaScript

document.addEventListener('DOMContentLoaded', function() {
  // 初始化语言
  initLanguageSwitcher();
  
  // 初始化产品展示
  initProductShowcase();
  
  // 初始化导航
  initNavigation();
  
  // 初始化表单
  initForms();
  
  // 初始化动画
  initAnimations();
  
  // 初始化产品筛选
  initProductFilter();
});

// 语言切换器初始化
function initLanguageSwitcher() {
  const langSwitcher = document.getElementById('langSwitcher');
  if (!langSwitcher) return;
  
  // 填充语言选项
  const languages = i18n.getAvailableLanguages();
  languages.forEach(lang => {
    const option = document.createElement('option');
    option.value = lang.code;
    option.textContent = `${lang.flag} ${lang.nativeName}`;
    if (lang.code === i18n.getLanguage()) {
      option.selected = true;
    }
    langSwitcher.appendChild(option);
  });
  
  // 语言切换事件
  langSwitcher.addEventListener('change', function() {
    const oldCurrencyType = i18n.getCurrencyType();
    i18n.setLanguage(this.value);
    productManager.setLanguage(this.value);
    updatePageContent();
    
    // 根据新的币种类型应用不同的换算规则
    const newCurrencyType = i18n.getCurrencyType();
    if (oldCurrencyType !== newCurrencyType) {
      // 币种类型变化时重新计算所有价格
      updatePricesWithNewCurrency(newCurrencyType);
    }
  });
  
  // 应用保存的语言
  const savedLang = i18n.getLanguage();
  langSwitcher.value = savedLang;
  productManager.setLanguage(savedLang);
}

// 更新页面内容
function updatePageContent() {
  // 更新所有带有 data-i18n 属性的元素
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    const translation = i18n.t(key);
    if (translation) {
      el.textContent = translation;
    }
  });
  
  // 更新所有带有 data-i18n-placeholder 属性的元素
  document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
    const key = el.getAttribute('data-i18n-placeholder');
    const translation = i18n.t(key);
    if (translation) {
      el.placeholder = translation;
    }
  });
  
  // 更新价格显示
  updatePriceDisplay();
  
  // 更新产品列表
  renderProducts();
}

// 更新价格显示
function updatePriceDisplay() {
  const currencyType = i18n.getCurrencyType();
  
  document.querySelectorAll('[data-price]').forEach(el => {
    const basePrice = parseFloat(el.getAttribute('data-price'));
    const formattedPrice = formatPriceByCurrency(basePrice, currencyType);
    el.textContent = formattedPrice;
  });
}

// 根据币种类型格式化价格
function formatPriceByCurrency(basePriceUSD, currencyType) {
  const currency = i18n.getCurrency();
  
  switch (currencyType) {
    case 'cny':
      // 人民币：直接使用汇率换算
      return `${currency.symbol}${Math.round(basePriceUSD * currency.rate)}`;
    
    case 'usd':
      // 美元：数值保持不变，只改变单位
      return `${currency.symbol}${basePriceUSD.toFixed(2)}`;
    
    case 'other':
      // 其他币种：使用历史最高汇率，确保金额最高
      const highestRate = currency.highestRate || currency.rate;
      const convertedValue = basePriceUSD * highestRate;
      
      if (currency.code === 'JPY' || currency.code === 'KRW') {
        return `${currency.symbol}${Math.round(convertedValue).toLocaleString()}`;
      } else {
        return `${currency.symbol}${convertedValue.toFixed(2)}`;
      }
    
    default:
      return `${currency.symbol}${basePriceUSD.toFixed(2)}`;
  }
}

// 根据新的币种类型更新所有价格
function updatePricesWithNewCurrency(currencyType) {
  const currency = i18n.getCurrency();
  
  document.querySelectorAll('[data-price]').forEach(el => {
    const basePriceUSD = parseFloat(el.getAttribute('data-price'));
    let displayValue;
    
    switch (currencyType) {
      case 'cny':
        // 人民币：使用汇率换算
        displayValue = basePriceUSD * currency.rate;
        el.textContent = `${currency.symbol}${Math.round(displayValue)}`;
        break;
      
      case 'usd':
        // 美元：保持数值不变
        el.textContent = `${currency.symbol}${basePriceUSD.toFixed(2)}`;
        break;
      
      case 'other':
        // 其他币种：使用历史最高汇率
        const highestRate = currency.highestRate || currency.rate;
        displayValue = basePriceUSD * highestRate;
        
        if (currency.code === 'JPY' || currency.code === 'KRW') {
          el.textContent = `${currency.symbol}${Math.round(displayValue).toLocaleString()}`;
        } else if (currency.code === 'EUR') {
          el.textContent = `${currency.symbol}${displayValue.toFixed(2)}`;
        } else if (currency.code === 'BRL') {
          el.textContent = `${currency.symbol}${displayValue.toFixed(2)}`;
        } else if (currency.code === 'RUB') {
          el.textContent = `${currency.symbol}${Math.round(displayValue).toLocaleString()}`;
        }
        break;
    }
  });
}

// 导航初始化
function initNavigation() {
  const mobileMenuBtn = document.querySelector('.mobile-menu-btn');
  const navLinks = document.querySelector('.nav-links');
  
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', function() {
      if (navLinks.style.display === 'flex') {
        navLinks.style.display = 'none';
      } else {
        navLinks.style.display = 'flex';
        navLinks.style.flexDirection = 'column';
        navLinks.style.position = 'absolute';
        navLinks.style.top = '60px';
        navLinks.style.left = '0';
        navLinks.style.right = '0';
        navLinks.style.background = 'rgba(15, 23, 42, 0.98)';
        navLinks.style.padding = '1rem';
        navLinks.style.borderBottom = '1px solid rgba(99, 102, 241, 0.1)';
      }
    });
  }
  
  // 平滑滚动
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
      const href = this.getAttribute('href');
      if (href !== '#') {
        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
          target.scrollIntoView({
            behavior: 'smooth',
            block: 'start'
          });
        }
      }
    });
  });
}

// 表单初始化
function initForms() {
  const contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      const formData = new FormData(contactForm);
      const data = Object.fromEntries(formData);
      
      console.log('Form submitted:', data);
      
      // 显示成功消息
      contactForm.style.display = 'none';
      const successMessage = document.getElementById('successMessage');
      if (successMessage) {
        successMessage.style.display = 'block';
      }
      
      // 5秒后重置
      setTimeout(() => {
        contactForm.reset();
        contactForm.style.display = 'block';
        if (successMessage) {
          successMessage.style.display = 'none';
        }
      }, 5000);
    });
  }
}

// 动画初始化
function initAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-in');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  document.querySelectorAll('.feature-card, .tool-card, .pricing-card').forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(20px)';
    card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(card);
  });
}

// 产品筛选初始化
function initProductFilter() {
  const filterTags = document.querySelectorAll('.filter-tag');
  const toolCards = document.querySelectorAll('.tool-card');
  
  if (filterTags.length > 0 && toolCards.length > 0) {
    filterTags.forEach(tag => {
      tag.addEventListener('click', function() {
        const filter = this.getAttribute('data-category');
        
        // 更新激活状态
        filterTags.forEach(t => {
          t.classList.remove('active');
          t.style.background = 'rgba(99, 102, 241, 0.2)';
        });
        this.classList.add('active');
        this.style.background = 'var(--primary)';
        
        // 筛选产品
        toolCards.forEach(card => {
          const category = card.getAttribute('data-category');
          if (filter === 'all' || category === filter) {
            card.style.display = 'block';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }
}

// 产品展示初始化
function initProductShowcase() {
  // 为每个产品卡片添加点击事件
  document.querySelectorAll('.tool-card').forEach(card => {
    card.addEventListener('click', function() {
      const productId = this.getAttribute('data-product-id');
      if (productId) {
        openProductModal(productId);
      }
    });
  });
}

// 打开产品详情弹窗
function openProductModal(productId) {
  const product = productManager.getProduct(productId);
  if (!product) return;
  
  // 创建弹窗HTML
  const modal = document.createElement('div');
  modal.className = 'product-modal';
  modal.innerHTML = `
    <div class="product-modal-content">
      <button class="modal-close" onclick="closeProductModal()">&times;</button>
      
      <div class="product-showcase">
        ${product.showcase.images.length > 0 ? `
          <div class="showcase-gallery">
            <div class="gallery-main">
              <img src="${product.showcase.images[0]}" alt="Product preview" />
            </div>
            ${product.showcase.images.length > 1 ? `
              <div class="gallery-thumbs">
                ${product.showcase.images.map((img, i) => `
                  <img src="${img}" alt="Thumbnail ${i+1}" class="${i === 0 ? 'active' : ''}" onclick="changeGalleryImage('${img}', this)" />
                `).join('')}
              </div>
            ` : ''}
          </div>
        ` : ''}
        
        ${product.showcase.video ? `
          <div class="showcase-video">
            <iframe src="${product.showcase.video}" frameborder="0" allowfullscreen></iframe>
          </div>
        ` : ''}
      </div>
      
      <div class="product-info">
        <div class="product-header">
          <span class="product-category">${productManager.getCategoryName(product.category)}</span>
          <h2>${productManager.getProductName(productId)}</h2>
          <p class="product-description">${productManager.getProductDescription(productId)}</p>
        </div>
        
        <div class="product-features">
          <h3>${i18n.t('product.features')}</h3>
          <ul>
            ${product.showcase.features.map(f => `<li>✓ ${f}</li>`).join('')}
          </ul>
        </div>
        
        <div class="product-versions">
          <h3>${i18n.t('product.version')} & ${i18n.t('product.price')}</h3>
          <div class="version-cards">
            ${product.versions.map(v => `
              <div class="version-card">
                <div class="version-name">${productManager.getVersionName(v)}</div>
                <div class="version-price" data-price="${BASE_PRICES_USD[productId]?.[v] || 0}">
                  ${i18n.formatPrice(BASE_PRICES_USD[productId]?.[v] || 0)}
                </div>
                <div class="version-actions">
                  <button class="btn btn-secondary" onclick="startTrial('${productId}', '${v}')">${i18n.t('product.trial')}</button>
                  <button class="btn btn-primary" onclick="purchaseProduct('${productId}', '${v}')">${i18n.t('product.purchase')}</button>
                </div>
              </div>
            `).join('')}
          </div>
        </div>
        
        ${product.versionsHistory.length > 0 ? `
          <div class="product-history">
            <h3>${i18n.t('product.versionHistory')}</h3>
            <div class="version-timeline">
              ${product.versionsHistory.map(h => `
                <div class="history-item">
                  <div class="history-version">v${h.version}</div>
                  <div class="history-date">${h.date}</div>
                  <div class="history-log">${h.log}</div>
                </div>
              `).join('')}
            </div>
          </div>
        ` : ''}
      </div>
    </div>
  `;
  
  document.body.appendChild(modal);
  
  // 添加弹窗样式
  addModalStyles();
  
  // 显示动画
  setTimeout(() => {
    modal.classList.add('active');
  }, 10);
  
  // ESC关闭
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeProductModal();
    }
  });
}

// 关闭产品弹窗
function closeProductModal() {
  const modal = document.querySelector('.product-modal');
  if (modal) {
    modal.classList.remove('active');
    setTimeout(() => {
      modal.remove();
    }, 300);
  }
}

// 切换图库图片
function changeGalleryImage(src, thumb) {
  const mainImg = document.querySelector('.gallery-main img');
  if (mainImg) {
    mainImg.src = src;
  }
  
  document.querySelectorAll('.gallery-thumbs img').forEach(t => {
    t.classList.remove('active');
  });
  thumb.classList.add('active');
}

// 试用产品
function startTrial(productId, version) {
  alert(`Trial started for ${productManager.getProductName(productId)} (${productManager.getVersionName(version)})`);
}

// 购买产品
function purchaseProduct(productId, version) {
  const price = BASE_PRICES_USD[productId]?.[version] || 0;
  const formattedPrice = i18n.formatPrice(price);
  alert(`Purchase: ${productManager.getProductName(productId)} (${productManager.getVersionName(version)}) - ${formattedPrice}`);
}

// 添加弹窗样式
function addModalStyles() {
  if (document.getElementById('modal-styles')) return;
  
  const styles = document.createElement('style');
  styles.id = 'modal-styles';
  styles.textContent = `
    .product-modal {
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: rgba(0, 0, 0, 0.8);
      z-index: 10000;
      display: flex;
      align-items: center;
      justify-content: center;
      opacity: 0;
      transition: opacity 0.3s ease;
      overflow-y: auto;
      padding: 20px;
    }
    
    .product-modal.active {
      opacity: 1;
    }
    
    .product-modal-content {
      background: var(--bg-card);
      border-radius: 16px;
      max-width: 900px;
      width: 100%;
      max-height: 90vh;
      overflow-y: auto;
      position: relative;
      transform: scale(0.9);
      transition: transform 0.3s ease;
    }
    
    .product-modal.active .product-modal-content {
      transform: scale(1);
    }
    
    .modal-close {
      position: absolute;
      top: 15px;
      right: 15px;
      width: 40px;
      height: 40px;
      border: none;
      background: rgba(255, 255, 255, 0.1);
      color: white;
      font-size: 24px;
      border-radius: 50%;
      cursor: pointer;
      z-index: 10;
      transition: background 0.3s ease;
    }
    
    .modal-close:hover {
      background: rgba(255, 255, 255, 0.2);
    }
    
    .product-showcase {
      padding: 20px;
      border-bottom: 1px solid rgba(99, 102, 241, 0.1);
    }
    
    .showcase-gallery {
      margin-bottom: 20px;
    }
    
    .gallery-main {
      width: 100%;
      height: 300px;
      background: var(--bg-dark);
      border-radius: 12px;
      overflow: hidden;
      margin-bottom: 10px;
    }
    
    .gallery-main img {
      width: 100%;
      height: 100%;
      object-fit: cover;
    }
    
    .gallery-thumbs {
      display: flex;
      gap: 10px;
      overflow-x: auto;
    }
    
    .gallery-thumbs img {
      width: 80px;
      height: 60px;
      object-fit: cover;
      border-radius: 8px;
      cursor: pointer;
      opacity: 0.6;
      transition: opacity 0.3s ease;
    }
    
    .gallery-thumbs img:hover,
    .gallery-thumbs img.active {
      opacity: 1;
      border: 2px solid var(--primary);
    }
    
    .showcase-video {
      width: 100%;
      height: 300px;
      border-radius: 12px;
      overflow: hidden;
    }
    
    .showcase-video iframe {
      width: 100%;
      height: 100%;
    }
    
    .product-info {
      padding: 30px;
    }
    
    .product-header {
      margin-bottom: 30px;
    }
    
    .product-category {
      display: inline-block;
      padding: 4px 12px;
      background: rgba(99, 102, 241, 0.2);
      color: var(--primary);
      border-radius: 20px;
      font-size: 12px;
      margin-bottom: 10px;
    }
    
    .product-header h2 {
      font-size: 28px;
      margin-bottom: 10px;
    }
    
    .product-description {
      color: var(--text-secondary);
      line-height: 1.6;
    }
    
    .product-features {
      margin-bottom: 30px;
    }
    
    .product-features h3,
    .product-versions h3,
    .product-history h3 {
      font-size: 18px;
      margin-bottom: 15px;
      color: var(--primary);
    }
    
    .product-features ul {
      list-style: none;
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 10px;
    }
    
    .product-features li {
      padding: 8px 0;
      color: var(--text-secondary);
    }
    
    .version-cards {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
      gap: 15px;
    }
    
    .version-card {
      background: var(--bg-dark);
      border-radius: 12px;
      padding: 20px;
      text-align: center;
      border: 1px solid rgba(99, 102, 241, 0.2);
      transition: border-color 0.3s ease;
    }
    
    .version-card:hover {
      border-color: var(--primary);
    }
    
    .version-name {
      font-size: 18px;
      font-weight: 600;
      margin-bottom: 10px;
    }
    
    .version-price {
      font-size: 28px;
      font-weight: 700;
      color: var(--secondary);
      margin-bottom: 15px;
    }
    
    .version-actions {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    
    .version-actions .btn {
      padding: 10px 20px;
      font-size: 14px;
    }
    
    .version-timeline {
      border-left: 2px solid var(--primary);
      padding-left: 20px;
    }
    
    .history-item {
      position: relative;
      padding-bottom: 20px;
    }
    
    .history-item::before {
      content: '';
      position: absolute;
      left: -26px;
      top: 5px;
      width: 10px;
      height: 10px;
      background: var(--primary);
      border-radius: 50%;
    }
    
    .history-version {
      font-weight: 600;
      color: var(--primary);
    }
    
    .history-date {
      font-size: 12px;
      color: var(--text-secondary);
      margin-bottom: 5px;
    }
    
    .history-log {
      color: var(--text-secondary);
    }
    
    @media (max-width: 768px) {
      .product-modal-content {
        max-height: 95vh;
      }
      
      .gallery-main {
        height: 200px;
      }
      
      .product-info {
        padding: 20px;
      }
    }
  `;
  document.head.appendChild(styles);
}

// 渲染产品列表
function renderProducts() {
  const container = document.getElementById('productsContainer');
  if (!container) return;
  
  const products = productManager.getAllProducts();
  const lang = i18n.getLanguage();
  
  container.innerHTML = products.map(product => `
    <div class="tool-card" data-product-id="${product.id}" data-category="${product.category}">
      <div class="tool-image">${product.icon}</div>
      <div class="tool-content">
        <span class="tool-tag">${productManager.getCategoryName(product.category)}</span>
        <h3>${productManager.getProductName(product.id)}</h3>
        <p>${productManager.getProductDescription(product.id)}</p>
        <div class="tool-footer">
          <span class="tool-price" data-price="${BASE_PRICES_USD[product.id]?.pro || 0}">
            ${i18n.formatPrice(BASE_PRICES_USD[product.id]?.pro || 0)}
          </span>
          <button class="tool-btn" onclick="openProductModal('${product.id}')">
            ${i18n.t('tools.learnMore')}
          </button>
        </div>
      </div>
    </div>
  `).join('');
  
  // 重新绑定点击事件
  initProductShowcase();
}

// FAQ Toggle Function
function toggleAnswer(id) {
  const answer = document.getElementById('answer' + id);
  const arrow = document.getElementById('arrow' + id);
  
  if (answer.style.display === 'none' || !answer.style.display) {
    answer.style.display = 'block';
    if (arrow) arrow.textContent = '▲';
  } else {
    answer.style.display = 'none';
    if (arrow) arrow.textContent = '▼';
  }
}

// Analytics tracking
function trackEvent(eventName, eventData) {
  console.log('Event tracked:', eventName, eventData);
}

// Newsletter subscription
function subscribeNewsletter(email) {
  console.log('Newsletter subscription:', email);
  alert(i18n.getLanguage() === 'zh-CN' ? '订阅成功！我们将定期向您发送最新资讯。' : 'Subscribed successfully! We will send you regular updates.');
}
