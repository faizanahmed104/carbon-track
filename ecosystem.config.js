module.exports = {
    apps: [
      {
        name: 'carbontrack-be',          // Name of the application
        script: './server.js',              // Entry point to your app (adjust this to your app's main file)
        instances: 'max',                // Number of instances to run (or 'max' to scale based on CPU cores)
        exec_mode: 'cluster',           // Cluster mode for multiple instances
        env: {
          NODE_ENV: 'development'       // Environment variables for development
        },
        env_production: {
          NODE_ENV: 'production'       // Environment variables for production
        },
        log_file: './logs/combined.log',  // Log file path (optional)
        out_file: './logs/out.log',       // Standard output file
        error_file: './logs/error.log',   // Standard error output file
        time: true                       // Add timestamp to logs
      }
    ]
  };
  