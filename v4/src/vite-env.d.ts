/// <reference types="vite/client" />

declare module '*?raw' {
  const src: string
  export default src
}

declare global {
  interface Window {
    __lbaAlive?: boolean
    __tsAlive?: boolean
  }
}

export {}
