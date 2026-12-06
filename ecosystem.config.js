module.exports = {
  apps: [
    {
      name: "tcstracking-group",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 3000",
      cwd: "/var/www/tcstracking.org",
      instances: "max",
      exec_mode: "cluster",
      watch: false,
      max_memory_restart: "1G",
      env: {
        NODE_ENV: "production",
        PORT: 3000,
        TRACKING_PROVIDER: "mock",
        NEXT_PUBLIC_SITE_URL: "https://tcstracking.org",
      },
      env_production: {
        NODE_ENV: "production",
        PORT: 3000,
      },
      error_file: "/var/log/pm2/tcstracking-err.log",
      out_file: "/var/log/pm2/tcstracking-out.log",
      merge_logs: true,
      log_date_format: "YYYY-MM-DD HH:mm:ss Z",
    },
  ],
};
