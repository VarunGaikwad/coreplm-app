/// <reference types="vite/client" />

// Tailwind CSS v4 types
declare module '*.css' {
  const content: string;
  export default content;
}

// Material Symbols font
declare module '*.woff2' {
  const content: string;
  export default content;
}

// Extend window for global tailwind config
interface Window {
  tailwind?: {
    config: Record<string, unknown>;
  };
}