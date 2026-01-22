/// <reference types="next" />
/// <reference types="next/image-types/global" />

// NOTE: This file should not be edited

interface ImportMetaEnv {
  readonly NEXT_PUBLIC_API_BASE?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
