"use client";

import { useState } from "react";
import { CONTACT, SERVICES } from "@/lib/site";

export default function LeadForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState(SERVICES[0].title);
  const [message, setMessage] = useState("");

  const subject = "Заявка с rigroll.ru";
  const body = [
    `Имя: ${name || "—"}`,
    `Контакт: ${contact || "—"}`,
    `Услуга: ${service}`,
    "",
    "Задача:",
    message || "—",
  ].join("\n");

  const mailtoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    subject,
  )}&body=${encodeURIComponent(body)}`;

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">
          Расскажите о задаче
        </h2>
        <p className="mt-4 text-lg text-slate-600">
          Опишите, что болит и какой результат нужен. Ответим в течение
          рабочего дня и предложим оценку — бесплатно.
        </p>
        <a
          href={`https://t.me/${CONTACT.telegram}`}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-6 py-3 font-medium text-slate-700 transition-colors hover:bg-slate-50"
        >
          Написать в Telegram
        </a>
      </div>

      <form
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
        onSubmit={(e) => {
          e.preventDefault();
          window.location.href = mailtoHref;
        }}
      >
        <div>
          <label
            htmlFor="lead-name"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Имя
          </label>
          <input
            id="lead-name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
            placeholder="Как к вам обращаться"
          />
        </div>

        <div>
          <label
            htmlFor="lead-contact"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Контакт
          </label>
          <input
            id="lead-contact"
            type="text"
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
            placeholder="Телефон, Telegram или email"
          />
        </div>

        <div>
          <label
            htmlFor="lead-service"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Что нужно
          </label>
          <select
            id="lead-service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
          >
            {SERVICES.map((s) => (
              <option key={s.id} value={s.title}>
                {s.title}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label
            htmlFor="lead-message"
            className="mb-1 block text-sm font-medium text-slate-700"
          >
            Описание задачи
          </label>
          <textarea
            id="lead-message"
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
            placeholder="Что нужно автоматизировать или сделать"
          />
        </div>

        <button
          type="submit"
          className="w-full rounded-lg bg-brand-600 px-6 py-3 font-medium text-white transition-colors hover:bg-brand-700"
        >
          Отправить заявку
        </button>
        <p className="text-center text-xs text-slate-500">
          Заявка откроется в вашем почтовом клиенте. Отправка данных ничем не
          отличается от обычного письма.
        </p>
      </form>
    </div>
  );
}
