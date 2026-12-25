import type { NextConfig } from 'next';

const config: NextConfig = {
  // Alamat lama dari versi HTML statis.
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/project-detail.html', destination: '/#karya', permanent: true },
    ];
  },
};

export default config;
