// vite.config.js

import { defineConfig } from "vite";
import tailwindcss from "@tailwindcss/vite"; // 👈 مطمئن شوید این خط هست

export default defineConfig({
  plugins: [
    tailwindcss(), // 👈 و این پلاگین به لیست اضافه شده باشد
    // اگر از React یا Vue استفاده می‌کنید، پلاگین مربوطه اینجا اضافه می‌شود
  ],
});
