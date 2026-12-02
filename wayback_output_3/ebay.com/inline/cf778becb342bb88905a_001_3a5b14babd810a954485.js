if (typeof window !== "undefined") {
          const start = Date.now();
          window.addEventListener("load", () => {
            window.loadEventEndTime = Date.now() - start;
          });
        }