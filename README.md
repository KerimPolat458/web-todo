# Yapılacaklar (Todo) Uygulaması

React + Vite + Tailwind CSS ile geliştirilmiş basit bir yapılacaklar listesi. Görevler tarayıcının **localStorage** alanında saklanır; backend gerekmez.

**Canlı link:** https://kerimpolat-web-todo.netlify.app

![Uygulama ekran görüntüsü](screenshots/01-todo-listesi.png)

## Özellikler
- **Ekle:** Yeni görev eklenir.
- **Listele:** Görevler listelenir, tamamlananlar üstü çizili görünür.
- **Güncelle:** Görev metni düzenlenir (Enter ile kaydet, Esc ile vazgeç); görev tamamlandı olarak işaretlenir.
- **Sil:** Görev listeden kaldırılır.
- Sayfa yenilense de görevler korunur.

## Kullanılan teknolojiler
React, Vite, Tailwind CSS

## Klasör yapısı
```
src/
  components/   # TodoForm, TodoList, TodoItem
  pages/        # Home sayfası
  interfaces/   # Todo veri yapısı ve yardımcıları
```

## Kurulum
```bash
git clone https://github.com/KerimPolat458/web-todo.git
cd web-todo
npm install
npm run dev      # geliştirme sunucusu
npm run build    # dist/ klasörüne üretim derlemesi
```

## Yayınlama (Netlify)
Build komutu: `npm run build` · Publish dizini: `dist`
