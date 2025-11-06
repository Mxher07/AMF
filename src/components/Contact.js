import React from 'react';

// 联系组件
function Contact() {
  return (
    <section className="section">
      <h2>取得联系</h2>
      <p>
        点击图片加入对应应用程序官方交流群:<br />
        <strong>
          <a href="https://qm.qq.com/q/38KLjFYFtS" target="_blank" rel="noopener noreferrer">
            <img 
              src="https://wiki.connect.qq.com/wp-content/uploads/2021/01/bt_blue_24X24.png" 
              alt="加入QQ群" 
              className="contact-icon"
            />
          </a>
        </strong>
        <strong>
          <a href="https://kook.vip/Y7tMeA" target="_blank" rel="noopener noreferrer">
            <img 
              src="https://m.kookapp.cn/favicon.ico" 
              alt="加入KOOK频道" 
              className="contact-icon"
            />
          </a>
        </strong>
      </p>
    </section>
  );
}

export default Contact;
