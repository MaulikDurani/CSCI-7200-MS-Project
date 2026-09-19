async function fetchConfiguration() {
          try {
            const response = await fetch(`https://www.nike.com/static/dotcom/shared-config/public/us/config.json`);
            const data = await response.json();
            const config = data?.config;
            if(window.location.search) {
              const url = new URL(window.location.href);
              const searchParams = url.searchParams;
              for (const [key, value] of searchParams) {
                if (key.startsWith('config.')) {
                  config[key.split('.')[1]] = value === 'true';
                }
              }
            }
            return { ...data, config};
          } catch (error) {
            if (window.newrelic && window.newrelic.addPageAction) {
              window.newrelic.addPageAction('GLOBAL_CONFIG_FETCH_ERROR',
              {
                errorName: error.name,
                errorMessage: error.message,
                stackTrace: error.stack
              }
              );
            }
            console.error('Error fetching global configuration:', error);
            return null;
          }
        }

        // Begin fetching the global config ASAP and return the promise in window.getGlobalConfig()
        const globalConfig = fetchConfiguration();
        window.getGlobalConfig = async () => {
          const config = await globalConfig;
          if (!config) throw Error('Error fetching global configuration.');
          return config;
        }