import type { NextConfig } from "next";

// Статический лендинг: сборка в out/, отдаётся nginx без Node-сервера.
// Security-заголовки и HTTP->HTTPS задаются на nginx (при static export
// redirects/headers из этого файла не применяются).
const nextConfig: NextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
  // Next 16.5 дописывает в AGENTS.md служебные блоки — отключаем, чтобы
  // не мусорить в наш кастомный AGENTS.md.
  agentRules: false,
  experimental: { agentUpgrade: false },
};

export default nextConfig;
