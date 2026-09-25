var patch = {
      environment: "prod",
      publish_sampling_rate: 0.01,
      min_required_memory_gb: 8
    };
        
            window.SERVICE_WORKER_CONFIGURATION = !!window.SERVICE_WORKER_CONFIGURATION
              ? Object.assign(window.SERVICE_WORKER_CONFIGURATION, patch)
              : patch;