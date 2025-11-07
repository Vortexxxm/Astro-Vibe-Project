const LoadingScreen = () => {
  return (
    <div className="fixed inset-0 bg-oman-black flex items-center justify-center z-50">
      <div className="text-center">
        <div className="loading-logo mb-8">
          <div className="w-24 h-24 bg-oman-gold rounded-2xl flex items-center justify-center mx-auto box-glow">
            <span className="text-5xl font-orbitron font-bold text-oman-black">OE</span>
          </div>
        </div>
        <h2 className="text-2xl font-orbitron font-bold text-oman-gold gold-glow-strong mb-4">
          OMAN E-SPORTS LEAGUE
        </h2>
        <div className="flex space-x-2 justify-center">
          <div className="w-3 h-3 bg-oman-gold rounded-full animate-bounce" style={{ animationDelay: '0ms' }}></div>
          <div className="w-3 h-3 bg-oman-gold rounded-full animate-bounce" style={{ animationDelay: '150ms' }}></div>
          <div className="w-3 h-3 bg-oman-gold rounded-full animate-bounce" style={{ animationDelay: '300ms' }}></div>
        </div>
      </div>
    </div>
  );
};

export default LoadingScreen;
