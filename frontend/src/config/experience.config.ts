export const experienceConfig = {
  enabled: true,

  camera: {
    position: [0, 0, 8] as [number, number, number],
    fov: 50,
    near: 0.1,
    far: 100,
  },

  renderer: {
    alpha: true,
    antialias: true,
    powerPreference: "high-performance",
  },

  quality: {
    high: {
      dpr: [1, 2] as [number, number],
      particleCount: 2000,
      antialias: true,
    },

    medium: {
      dpr: [1, 1.5] as [number, number],
      particleCount: 1000,
      antialias: true,
    },

    low: {
      dpr: [1, 1] as [number, number],
      particleCount: 400,
      antialias: false,
    },
  },

  colors: {
    background: "#050509",
    primary: "#7955FF",
    secondary: "#40DFFF",
    highlight: "#A895FF",
    white: "#E8ECF5",
  },

  particles: {
    size: 0.025,
    opacity: 0.65,
    spread: 18,
    rotationSpeed: 0.025,
    movementSpeed: 0.15,
  },

  interaction: {
    enabled: true,
    pointerSensitivity: 0.35,
    damping: 0.08,
  },

  accessibility: {
    respectReducedMotion: true,
    disableOnUnsupportedDevices: true,
    pauseWhenHidden: true,
  },
} as const;

export type ExperienceConfig = typeof experienceConfig;

export type ExperienceQuality =
  keyof typeof experienceConfig.quality;