import { ArrowRight } from "lucide-react";
import { CONTACT } from "@/lib/site";

export default function Hero() {
  return (
    <section className="bg-gradient-to-b from-brand-50 to-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-28">
        <div className="max-w-3xl">
          <span className="inline-block rounded-full bg-brand-100 px-3 py-1 text-sm font-medium text-brand-800">
            Цифровые услуги для ИП и малого бизнеса
          </span>
          <h1 className="mt-6 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Снимаем рутину — бизнес работает сам
          </h1>
          <p className="mt-6 text-lg text-slate-600">
            Интеграции с маркетплейсами, автоматизация процессов, дашборды и
            сайты под ключ. Вы получаете готовый результат, а не просто код.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href={`https://t.me/${CONTACT.telegram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-brand-600 px-6 py-3 font-medium text-white transition-colors hover:bg-brand-700"
            >
              Обсудить задачу
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#services"
              className="inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Смотреть услуги
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
