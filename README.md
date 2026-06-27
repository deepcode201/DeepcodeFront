# Deep Code — Landing Page

Full-stack development studio landing page. **Next.js 14 (App Router) + TypeScript + Tailwind CSS + Framer Motion**.

Dizayna uyğun qaranlıq tema, blue→purple gradientlər, "Deep Code" branding və 7 bölmə: Hero, Services, Projects, Engineering/About, FAQ, Contact (+ success modal) və Footer.

---

## Quraşdırma / Setup

```bash
# 1. Paketləri yüklə
npm install

# 2. Development server (http://localhost:3000)
npm run dev

# 3. Production build
npm run build
npm run start
```

> **Qeyd:** `next/font/google` Inter, Sora və JetBrains Mono şriftlərini build zamanı internetdən yükləyir. İlk build üçün internet bağlantısı lazımdır.

---

## Struktur

```
deep-code/
├── public/
│   ├── logo.png                      # Deep Code logo (şəffaf fon)
│   └── projects/                     # Layihə şəkilləri
│       ├── crypto-dashboard.jpg
│       └── mobile-apps.jpg
├── src/
│   ├── app/
│   │   ├── globals.css               # Dizayn tokenləri + utility class-lar
│   │   ├── layout.tsx                # Şriftlər + SEO metadata
│   │   └── page.tsx                  # Bütün bölmələri birləşdirir
│   ├── components/
│   │   ├── Navbar.tsx                # Sticky nav + mobil menyu
│   │   ├── Hero.tsx                  # Başlıq + statistika
│   │   ├── Services.tsx              # 4 xidmət kartı
│   │   ├── Projects.tsx              # Layihə kartları
│   │   ├── Engineering.tsx           # Studiya hekayəsi + kod pəncərəsi
│   │   ├── FAQ.tsx                    # Accordion
│   │   ├── Contact.tsx               # Form + success modal
│   │   ├── Footer.tsx                # Footer
│   │   └── Reveal.tsx                # Scroll animasiya wrapper
│   └── lib/
│       └── data.ts                   # Bütün məzmun (mətnlər, linklər)
├── tailwind.config.ts                # Rənglər, şriftlər, animasiyalar
├── tsconfig.json
└── package.json
```

---

## Məzmunu dəyişmək

Bütün mətnlər, xidmətlər, layihələr, FAQ və əlaqə məlumatları **`src/lib/data.ts`** faylındadır. Dizaynı dəyişmək üçün rənglər **`tailwind.config.ts`** və `src/app/globals.css` fayllarındadır.

## İstifadə olunan texnologiyalar

- **Next.js 14** — App Router, Server Components
- **TypeScript** — tip təhlükəsizliyi
- **Tailwind CSS** — utility-first stil
- **Framer Motion** — animasiyalar (scroll reveal, modal, accordion)
- **lucide-react** — ikonlar
