import React from 'react';

// 游戏组件
function GameSection({ gameLoaded, onPlayGame }) {
  const handleFullscreen = () => {
    // 全屏功能
    if (document.documentElement.requestFullscreen) {
      document.documentElement.requestFullscreen();
    }
  };

  return (
    <div className="frosted-glass game-section">
      <button 
        id="playGame" 
        onClick={onPlayGame}
        className="game-button"
      >
        玩玩冰与火之舞网页旧版
      </button>
      <button 
        id="immersiveFullscreen" 
        onClick={handleFullscreen}
        className="game-button"
      >
        全屏
      </button>
      
      {gameLoaded && (
        <iframe
          src="https://crazygames-poki.com/embed/a-dance-of-fire-and-ice"
          width="100%"
          height="600px"
          frameBorder="0"
          title="冰与火之舞游戏"
        />
      )}
    </div>
  );
}

export default GameSection;
