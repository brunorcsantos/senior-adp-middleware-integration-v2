const methods = ["log", "info", "warn", "error", "debug"];

methods.forEach((method) => {
   const original = console[method].bind(console);

   console[method] = (...args) => {
      const timestamp = new Date().toISOString();
      original(`[${timestamp}]`, ...args);
   };
});
