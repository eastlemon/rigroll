import { PROCESS } from "@/lib/site";

export default function Process() {
  return (
    <section id="process" className="mx-auto max-w-6xl px-4 py-20 sm:px-6">
      <div className="max-w-2xl">
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Как мы работаем
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Прозрачный процесс: вы всегда знаете, на каком этапе проект.
        </p>
      </div>
      <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
        {PROCESS.map((step, index) => (
          <li key={step.id} className="relative">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 font-semibold text-white">
              {index + 1}
            </div>
            <h3 className="mt-4 font-semibold text-slate-900">{step.title}</h3>
            <p className="mt-2 text-sm text-slate-600">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
