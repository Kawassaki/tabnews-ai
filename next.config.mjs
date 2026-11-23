// O proxy do Codespaces reescreve o header Origin para localhost:8000
const nextConfig = {
  experimental: { serverActions: { allowedOrigins: ["localhost:8000"] } },
};

export default nextConfig;
