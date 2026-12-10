import { CONTACT, SITE_NAME } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <div>
          <span className="font-bold text-slate-900">{SITE_NAME}</span>
          <p className="mt-1 text-sm text-slate-500">
            Цифровые услуги для малого бизнеса: интеграции, автоматизация,
            сайты.
          </p>
        </div>
        <div className="flex flex-col gap-2 text-sm sm:items-end">
          <a
            href={`https://t.me/${CONTACT.telegram}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-slate-600 transition-colors hover:text-slate-900"
          >
            Telegram: @{CONTACT.telegram}
          </a>
          <a
            href={`mailto:${CONTACT.email}`}
            className="text-slate-600 transition-colors hover:text-slate-900"
          >
            {CONTACT.email}
          </a>
        </div>
      </div>
      <div className="border-t border-slate-100 py-4">
        <p className="mx-auto max-w-6xl px-4 text-xs text-slate-400 sm:px-6">
          © {new Date().getFullYear()} {SITE_NAME}. Все права защищены.
        </p>
      </div>
    </footer>
  );
}
