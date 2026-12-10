import { Bot, Globe, LayoutDashboard, ShoppingCart, Check } from "lucide-react";
import { SERVICES, type Service } from "@/lib/site";

const ICONS: Record<string, typeof ShoppingCart> = {
  marketplaces: ShoppingCart,
  automation: Bot,
  apps: LayoutDashboard,
  sites: Globe,
};

function ServiceCard({ service }: { service: Service }) {
  const Icon = ICONS[service.id] ?? ShoppingCart;
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-100 text-brand-700">
        <Icon className="h-5 w-5" />
      </div>
      <h3 className="mt-4 text-lg font-semibold text-slate-900">
        {service.title}
      </h3>
      <p className="mt-2 text-sm text-slate-600">{service.text}</p>
      <ul className="mt-4 space-y-2">
        {service.points.map((point) => (
          <li key={point} className="flex items-start gap-2 text-sm text-slate-700">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
            <span>{point}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}

export default function Services() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Что мы делаем
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Не список технологий, а готовые решения под задачи малого бизнеса.
        </p>
      </div>
      <div className="mt-10 grid gap-6 sm:grid-cols-2">
        {SERVICES.map((service) => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </section>
  );
}
