/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_SITE_URL?: string
  readonly VITE_SIGNUP_URL?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}

