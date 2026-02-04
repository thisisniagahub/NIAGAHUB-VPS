// PM2 Ecosystem Configuration for NiagaBot
// Usage: pm2 start pm2.ecosystem.config.js

module.exports = {
  apps: [
    {
      name: 'niagabot-gateway',
      script: 'clawdbot',
      args: 'gateway',
      cwd: process.env.HOME + '/.clawdbot',
      
      // Instance configuration
      instances: 1,
      exec_mode: 'fork',
      
      // Auto restart
      autorestart: true,
      watch: false,
      max_memory_restart: '500M',
      
      // Restart configuration
      exp_backoff_restart_delay: 100,
      max_restarts: 10,
      min_uptime: '30s',
      
      // Environment
      env: {
        NODE_ENV: 'production',
        GATEWAY_PORT: 18789,
      },
      
      // Logging
      log_file: process.env.HOME + '/niagahub/logs/gateway.log',
      out_file: process.env.HOME + '/niagahub/logs/gateway.out.log',
      error_file: process.env.HOME + '/niagahub/logs/gateway.error.log',
      log_date_format: 'YYYY-MM-DD HH:mm:ss Z',
      merge_logs: true,
      
      // Graceful shutdown
      kill_timeout: 5000,
      listen_timeout: 10000,
      
      // Health monitoring
      time: true,
    },
  ],

  // Deployment configuration (optional)
  deploy: {
    production: {
      user: 'niagahub',
      host: ['YOUR_VPS_IP'],
      ref: 'origin/main',
      repo: 'git@github.com:niagahub/niagabot.git',
      path: '/home/niagahub/niagahub',
      'pre-deploy-local': '',
      'post-deploy': 'pnpm install && pm2 reload ecosystem.config.js --env production',
      'pre-setup': '',
    },
  },
};
