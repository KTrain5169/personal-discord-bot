import { bindings, defineConfig } from "cf/config";

// cf workers types calls this without a mode
export default defineConfig(() => ({
  worker: {
    name: "web",
    compatibilityDate: "2026-08-04",
    env: {
      DB: bindings.d1(),
      KV: bindings.kv(),
    },
  },
}));
