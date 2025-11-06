// App.js
import React, { useState, useEffect } from 'react';
import BackgroundSlider from './BackgroundSlider';
import RankingList from './RankingList';
import Header from './components/Header';
import Introduction from './components/Introduction';
import GettingStarted from './components/GettingStarted';
import Charts from './components/Charts';
import News from './components/News';
import Contact from './components/Contact';
import Footer from './components/Footer';
import GameSection from './components/GameSection';
import Docs from './Docs'; // 导入文档组件
import './App.css';
import './WinUI.css'; // 导入WinUI3风格
import amfLogo from './amf.jpg'; // 导入本地Logo

// 主应用组件
function App() {
  const [activeTab, setActiveTab] = useState('news'); // 'news', 'ranking' 或 'docs'
  const [showOrientationBanner, setShowOrientationBanner] = useState(false);
  const [gameLoaded, setGameLoaded] = useState(false);

  useEffect(() => {
    // 横屏提示
    const banner = setTimeout(() => {
      setShowOrientationBanner(true);
      setTimeout(() => setShowOrientationBanner(false), 2000);
    }, 100);

    return () => clearTimeout(banner);
  }, []);

  const handlePlayGame = () => {
    setGameLoaded(true);
  };

  // 渲染内容区域
  const renderContent = () => {
    if (activeTab === 'ranking') {
      return <RankingList />;
    } else if (activeTab === 'docs') {
      return <Docs />;
    }

    return (
      <div className="content frosted-glass">
        <Header />
        <Introduction />
        <GettingStarted />
        <Charts />
        <News />
        <Contact />
        <Footer />
        <GameSection 
          gameLoaded={gameLoaded} 
          onPlayGame={handlePlayGame} 
        />
      </div>
    );
  };

  return (
    <div className="App">
      <BackgroundSlider />
      
      {/* 顶部导航栏 */}
      <nav className="top-nav">
        <div className="nav-container">
          <div className="nav-logo">
            <img 
              src={amfLogo} 
              alt="AMF Logo" 
              className="logo"
            />
            <span>AMF 论坛</span>
          </div>
          <div className="nav-tabs">
            <button 
              className={`nav-tab ${activeTab === 'news' ? 'active' : ''}`}
              onClick={() => setActiveTab('news')}
            >
              📰 新闻中心
            </button>
            <button 
              className={`nav-tab ${activeTab === 'ranking' ? 'active' : ''}`}
              onClick={() => setActiveTab('ranking')}
            >
              🏆 排行榜
            </button>
            <button 
              className={`nav-tab ${activeTab === 'docs' ? 'active' : ''}`}
              onClick={() => setActiveTab('docs')}
            >
              📖 文档中心
            </button>
          </div>
        </div>
      </nav>

      {showOrientationBanner && (
        <div className="orientation-banner">
          使用横屏似乎更好
        </div>
      )}
      
      {renderContent()}
    </div>
  );
}

export default App;