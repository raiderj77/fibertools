interface Window {
  umami?: {
    track: (event: string, properties?: Record<string, unknown>) => void;
  };
}
