import { Check } from "lucide-react";
import { PACKAGES } from "@/lib/site";

export default function Packages() {
  return (
    <section id="packages" className="bg-slate-50">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">
            Пакеты и стоимость
          </h2>
          <p className="mt-4 text-lg text-slate-600">
            Цена привязана к объёму задачи, а не к часам. Точную оценку даём
            после короткого обсуждения — это бесплатно.
          </p>
        </div>
        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {PACKAGES.map((pkg) => (
            <div
              key={pkg.id}
              className={`rounded-2xl border bg-white p-6 shadow-sm ${
                pkg.featured
                  ? "border-brand-500 ring-2 ring-brand-500"
                  : "border-slate-200"
              }`}
            >
              {pkg.featured && (
                <span className="mb-3 inline-block rounded-full bg-brand-600 px-3 py-1 text-xs font-medium text-white">
                  Популярный выбор
                </span>
              )}
              <h3 className="text-lg font-semibold text-slate-900">{pkg.name}</h3>
              <div className="mt-3">
                <span className="text-3xl font-bold text-slate-900">
                  {pkg.price}
                </span>
                <span className="ml-2 text-sm text-slate-500">
                  {pkg.priceNote}
                </span>
              </div>
              <ul className="mt-6 space-y-3">
                {pkg.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
