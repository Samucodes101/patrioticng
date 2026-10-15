// PM2 process file for the API. Usage on the VPS (from the repo root):
//   pm2 start ecosystem.config.cjs && pm2 save
module.exports = {
  apps: [
    {
      name: 'patrioticng-api',
      // cwd must be Server/ so dotenv finds Server/.env
      cwd: `${__dirname}/Server`,
      script: 'src/app.js',
      instances: 1,
      exec_mode: 'fork',
      max_memory_restart: '300M',
      restart_delay: 3000,
      env: {
        NODE_ENV: 'production',
      },
    },
  ],
};
