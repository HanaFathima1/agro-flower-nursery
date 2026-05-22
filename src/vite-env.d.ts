/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_PASSWORD: string;
}

declare const __BUILD_TIME__: string;

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
