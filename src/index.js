// index.js
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import './WinUI.css'; // 导入WinUI3风格
import App from './App';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);