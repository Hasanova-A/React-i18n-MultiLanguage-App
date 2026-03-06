# Multi-Language React App (i18n & Routing) 🌍⚛️

Salam! Bu repository mənim **React.js** istifadə edərək hazırladığım çox səhifəli (Multi-page) və **Çoxdilli (Multi-language)** veb tətbiq layihəsidir. Layihənin əsas məqsədi müasir veb tətbiqlərdə lokallaşdırma (Localization - i18n) məntiqini qurmaq, səhifələrarası dinamik keçidləri təmin etmək və təkrar istifadə edilə bilən qlobal Layout arxitekturası yaratmaqdır.

## 🛠 Nələri öyrəndim və tətbiq etdim?

- **İnternationalization (i18n - Çoxdillilik):** Layihəyə `react-i18next` və `i18next` kitabxanalarını inteqrasiya etdim. Azərbaycan və İngilis dilləri üçün xüsusi JSON lüğətləri (`az.json`, `en.json`) yaradaraq, istifadəçinin bir kliklə bütün saytın dilini anında (səhifə yenilənmədən) dəyişməsini təmin etdim.
- **Dynamic Routing (Dinamik Yönləndirmə):** `react-router-dom` vasitəsilə tətbiqi fərqli səhifələrə (Home, Product) böldüm. Xüsusilə hər bir məhsul üçün fərdi səhifə yaradaraq dinamik URL parametrlərindən (`/product/:id`) istifadə etməyi (ProductDetail.jsx) öyrəndim.
- **Global Layout Arxitekturası:** Hər səhifədə Header və Footer kodlarını təkrar yazmamaq üçün onları `App.jsx` daxilində qlobal (Layout) komponent kimi tənzimlədim və mərkəzi məzmunu `<Routes>` daxilində render etdim.
- **API İnteqrasiyası və Data Rendering:** Məhsulları (Products) xarici mənbədən və ya mərkəzi statik fayldan çəkərək `map()` funksiyası ilə dinamik `<SingleProduct />` komponentləri şəklində ekrana çap etdim.
- **Aktiv Linklərin İdarə Edilməsi:** İstifadəçinin hansı səhifədə olduğunu vizual olaraq göstərmək üçün React Router-in `<NavLink>` komponentindən istifadə etdim.

## 📂 Layihənin Arxitekturası
- `src/i18n/` - Çoxdillilik konfiqurasiyası (`i18n.js`) və dil lüğətlərinin (JSON faylları) yerləşdiyi qovluq.
- `src/layout/` - Saytın bütün səhifələrində sabit qalan qlobal `Header` və `Footer` komponentləri.
- `src/pages/` - Router tərəfindən idarə olunan ana səhifələr (`Home`, `Product`, `ProductDetail`).
- `src/components/` - Məhsul kartı (`SingleProduct.jsx`) kimi kiçik, təkrar istifadə edilə bilən UI hissələri.

