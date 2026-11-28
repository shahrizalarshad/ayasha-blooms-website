import type { NextConfig } from "next";

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;

const nextConfig: NextConfig = {
  images: {
    // Product photos live in the ops app's public Supabase bucket "produk".
    remotePatterns: supabaseUrl ? [new URL(`${supabaseUrl}/storage/v1/object/public/produk/**`)] : [],
  },
  async redirects() {
    return [
      { source: "/bm", destination: "/ms", permanent: true },
      { source: "/catalog", destination: "https://app.ayashablooms.com/catalog", permanent: false },
      { source: "/catalog/:path*", destination: "https://app.ayashablooms.com/catalog/:path*", permanent: false },
      { source: "/katalog", destination: "https://app.ayashablooms.com/catalog", permanent: false },
    ];
  },
};

export default nextConfig;
