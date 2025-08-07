import { useIsMobile } from "@/hooks/use-mobile";

interface AnimationConfig {
  duration?: number;
  ease?: string;
  repeat?: number | typeof Infinity;
  delay?: number;
  [key: string]: unknown;
}

/**
 * Hook untuk mendapatkan konfigurasi animasi yang dioptimalkan untuk mobile
 * Mengurangi kompleksitas animasi di perangkat mobile untuk meningkatkan performa
 */
export function useOptimizedAnimation() {
  const isMobile = useIsMobile();

  // Konfigurasi animasi yang dioptimalkan untuk mobile
  const getAnimationConfig = (baseConfig: AnimationConfig): AnimationConfig => {
    if (isMobile) {
      return {
        ...baseConfig,
        // Kurangi durasi untuk animasi yang lebih cepat
        duration: baseConfig.duration ? baseConfig.duration * 1.5 : undefined,
        // Gunakan ease yang lebih sederhana
        ease: "easeOut",
        // Kurangi repeat count atau disable infinite repeat
        repeat: baseConfig.repeat === Infinity ? 5 : baseConfig.repeat,
      };
    }
    return baseConfig;
  };

  // Konfigurasi untuk animasi background yang berat
  const getBackgroundAnimationConfig = (
    baseConfig: AnimationConfig
  ): AnimationConfig | Record<string, never> => {
    if (isMobile) {
      // Disable animasi background yang berat di mobile
      return {};
    }
    return baseConfig;
  };

  // Konfigurasi untuk particle/floating elements
  const getParticleConfig = (desktopCount: number, mobileCount?: number) => {
    return {
      count: isMobile
        ? mobileCount ?? Math.ceil(desktopCount / 3)
        : desktopCount,
      animationConfig: isMobile
        ? { duration: 4, ease: "easeOut", repeat: 3 }
        : { duration: 3, ease: "easeInOut", repeat: Infinity },
    };
  };

  return {
    isMobile,
    getAnimationConfig,
    getBackgroundAnimationConfig,
    getParticleConfig,
    // Utilities
    shouldReduceMotion: isMobile,
    reducedOpacity: isMobile ? 0.1 : 0.2,
    reducedBlur: isMobile ? "blur-xl" : "blur-3xl",
  };
}
