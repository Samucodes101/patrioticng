// Simplified CSS-only background animation to avoid React Three Fiber conflicts
const ThreeBackground = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden">
      {/* Animated geometric shapes using CSS */}
      <div className="absolute top-1/4 right-1/4 w-96 h-96 border-4 border-primary/20 animate-spin-slow origin-center"></div>
      <div className="absolute bottom-1/3 left-1/4 w-64 h-64 border-4 border-accent/20 animate-pulse"></div>
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] border border-primary/10 rounded-full animate-ping-slow"></div>
    </div>
  );
};

export default ThreeBackground;
