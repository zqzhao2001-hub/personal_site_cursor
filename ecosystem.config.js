module.exports = {
  apps: [
    {
      name: "personal-site",
      script: "node_modules/next/dist/bin/next",
      args: "start -p 4100 -H 0.0.0.0",
      cwd: __dirname,
      instances: 1,
      autorestart: true,
      watch: false,
      max_memory_restart: "512M",
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
