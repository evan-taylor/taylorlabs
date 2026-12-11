let userConfig;
try {
  // try to import ESM first
  userConfig = await import("./v0-user-next.config.mjs");
} catch (_e) {
  try {
    // fallback to CJS import
    userConfig = await import("./v0-user-next.config");
  } catch (_innerError) {
    // ignore error
  }
}

/** @type {import('next').NextConfig} */
const nextConfig = {
  cacheComponents: true,
  async rewrites() {
    return [
      {
        source: "/.well-known/atproto-did",
        has: [{ type: "host", value: "taylor-labs\\.com" }],
        destination: "/.well-known/atproto-did.txt",
      },
    ];
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  experimental: {
    webpackBuildWorker: true,
    parallelServerBuildTraces: true,
    parallelServerCompiles: true,
  },
};

if (userConfig) {
  // ESM imports will have a "default" property
  const config = userConfig.default || userConfig;

  for (const key in config) {
    if (
      typeof nextConfig[key] === "object" &&
      !Array.isArray(nextConfig[key])
    ) {
      nextConfig[key] = {
        ...nextConfig[key],
        ...config[key],
      };
    } else {
      nextConfig[key] = config[key];
    }
  }
}

export default nextConfig;
