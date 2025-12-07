# بنية مشروع Nuxt.js 4

## 📂 التقسيمات الأساسية:

### 📁 `public/` - الملفات الثابتة
- `public/images/` - الصور (logo.png, hero.jpg, etc.)
- `public/icons/` - الأيقونات والفافيكون
- `public/videos/` - ملفات الفيديو
- الوصول: `/images/logo.png`

### 📁 `assets/` - الملفات المعالجة
- `assets/css/` - ملفات CSS/SCSS
- `assets/images/` - صور تحتاج معالجة
- `assets/fonts/` - الخطوط

### 📁 `pages/` - الصفحات (التوجيه التلقائي)
- `pages/index.vue` - الصفحة الرئيسية (/)
- `pages/about.vue` - صفحة عنا (/about)
- `pages/contact/index.vue` - صفحة اتصل بنا (/contact)

### 📁 `components/` - المكونات القابلة لإعادة الاستخدام
- `components/Header.vue`
- `components/Footer.vue`
- `components/Button.vue`

### 📁 `layouts/` - تخطيطات الصفحات
- `layouts/default.vue` - التخطيط الافتراضي
- `layouts/admin.vue` - تخطيط لوحة الإدارة

### 📁 `composables/` - الوظائف القابلة لإعادة الاستخدام
- `composables/useAuth.js`
- `composables/useApi.js`

### 📁 `middleware/` - الوسطاء
- `middleware/auth.js` - التحقق من المصادقة

### 📁 `plugins/` - الإضافات
- `plugins/vue-toastification.js`

## 🖼️ استخدام الصور:

### في public/:
```vue
<img src="/images/logo.png" alt="Logo">
```

### في assets/:
```vue
<img src="~/assets/images/hero.jpg" alt="Hero">
```