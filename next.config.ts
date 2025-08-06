import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverActions: {
    bodySizeLimit: '10mb' // یا هر مقدار دلخواه مثل '5mb', '20mb', ...
  }, api: {
    bodyParser: false, // برای آپلود فایل لازم است
  },
  
  images : {
    remotePatterns : [
      {
        protocol : "https",
        hostname : "ik.imagekit.io",
        port : "",
      },
    ],
  },
  experimental : {
    serverActions : {
      bodySizeLimit: '10mb' 
    }
  }
};



export default nextConfig;
