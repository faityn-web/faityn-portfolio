import { contactInfo } from "@/lib/siteData";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-black/30 py-12">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-white/70">© {year} 2 хоногт вэбсайт. Бүх эрх хуулиар хамгаалагдсан.</p>
          <p className="mt-3 text-sm text-white/60">
            Холбоо барих: {contactInfo.phone} | {contactInfo.email}
          </p>
        </div>
        <div className="flex flex-wrap gap-4 text-sm text-white/70">
          <a href={contactInfo.telegram} target="_blank" rel="noreferrer" className="hover:text-white">
            Telegram
          </a>
          <a href={contactInfo.facebook} target="_blank" rel="noreferrer" className="hover:text-white">
            Facebook
          </a>
          <a href="/admin" className="hover:text-white">
            Админ нэвтрэх
          </a>
        </div>
      </div>
    </footer>
  );
}
