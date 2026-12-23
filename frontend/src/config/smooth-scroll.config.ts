export const smoothScrollConfig = {
  enabled: true,

  animation: {
    lerp: 0.1,
    smoothWheel: true,
    syncTouch: false,
    wheelMultiplier: 1,
    touchMultiplier: 1,
    infinite: false,
  },

  integration: {
    syncWithGSAP: true,
    autoRaf: false,
    autoResize: true,
  },

  navigation: {
    anchors: false,
    stopInertiaOnNavigate: true,
  },

  accessibility: {
    respectReducedMotion: true,
    preserveNativeTouch: true,
  },
} as const;

export type SmoothScrollConfig =
  typeof smoothScrollConfig;