import React, { useState, useEffect } from 'react';

// 页脚组件
function Footer() {
  const [gradientStyle, setGradientStyle] = useState({});

  useEffect(() => {
    // 渐变效果
    const interval = setInterval(() => {
      const startHue = Math.floor(Math.random() * 360);
      const endHue = (startHue + 60) % 360;
      setGradientStyle({
        background: `linear-gradient(45deg, hsl(${startHue}, 100%, 50%), hsl(${endHue}, 100%, 50%))`,
        padding: '10px',
        borderRadius: '5px',
        fontSize: '16px',
        color: 'white',
        textShadow: '1px 1px 2px rgba(0, 0, 0, 0.2)'
      });
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <footer className="section">
      <p>网站原作者: MMXCawa</p>
      <p style={gradientStyle}>网站修改者: Nature9</p>
      <p>上次更新: 2025.11.25 (这个网站很简陋不是吗)</p>
      <hr className="footer-divider" />
    </footer>
  );
}

export default Footer;
