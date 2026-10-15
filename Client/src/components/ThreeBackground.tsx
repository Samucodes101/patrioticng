const ThreeBackground = () => {
  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
      {/* Animated geometric shapes */}
      <div className="absolute top-1/4 right-1/4 w-[500px] h-[500px] border border-primary/10 animate-spin-slow origin-center rounded-full" />
      <div className="absolute bottom-1/3 left-1/4 w-72 h-72 border border-accent/10 rounded-full animate-pulse" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] border border-primary/5 rounded-full animate-ping-slow" />
      {/* Glow orbs */}
      <div className="absolute top-1/3 left-1/3 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/3 w-48 h-48 bg-accent/5 rounded-full blur-3xl animate-float" style={{ animationDelay: '3s' }} />
    </div>
  );
};

export default ThreeBackground;
