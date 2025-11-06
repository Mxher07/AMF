import React from 'react';

// 新闻项组件
function NewsItem({ date, title, content }) {
  return (
    <div className="news-item">
      <h3>{date} {title}</h3>
      <h4>{content}</h4>
    </div>
  );
}

// 周报组件
function WeeklyReports() {
  const reports = [
    { number: 1, url: "https://www.kuaishou.com/f/Xah5DLryY2ZTFSZ" },
    { number: 2, url: "https://www.bilibili.com/video/BV1wbBsYyEXs" },
    { number: 3, url: "https://www.bilibili.com/video/BV1WhzdYqE9K" },
    { number: 4, url: "https://www.bilibili.com/video/BV1fBqDYzEhV" },
    { number: 5, url: "https://www.bilibili.com/video/BV1CykAYZEkE" },
    { number: 6, url: "https://www.kuaishou.com/f/X-8QOWvwfMkDx2ko" },
    { number: 7, url: "https://www.bilibili.com/video/BV15AwNePEqz" }
  ];

  return (
    <div className="frosted-glass weekly-reports">
      <div style={{textAlign: 'center'}}>
        {reports.map(report => (
          <div key={report.number}>
            <a href={report.url} target="_blank" rel="noopener noreferrer">
              第{report.number}期
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

// 新闻组件
function News() {
  return (
    <section className="section">
      <h2>新闻</h2>
      
      <NewsItem 
        date="2025-05-01"
        title="【结束】第三届冰与火之舞移动端锦标赛 Adofai Mobile Championship & Cup III"
        content={<a href="AMF/AMC3.html">详情</a>}
      />
      
      <NewsItem 
        date="2025-03-03"
        title="AMF评级体系大改"
        content={
          <>
            评级体系大致等同于<a href="https://adofai.gg">ADOFAI.GG</a>,引入了21.4到22.5级，旧评级将会被保留一段时间，然后正式删除，<br />
            若发现虚高或者虚低谱面请于Q群或KOOK频道提出。（谱面信息json将会在三月中旬更新）
          </>
        }
      />
      
      <NewsItem 
        date="2025-02-10"
        title="AMF评级体系更改？"
        content="今天，因为TUF将对U级谱面进行再细分，AMF废除了TUF所所制定的PGU评级，改为纯数字评级。目前最新的评级体系和标准谱面仍在商议中"
      />
      
      <NewsItem 
        date="2025-01-19"
        title="冰与火之舞移动端周报"
        content={
          <>
            一个由
            <a href="https://space.bilibili.com/520585044">MMXCawa</a>, 
            <a href="https://space.bilibili.com/1575020961">qiuqiuADOFAI</a>, 
            <a href="https://space.bilibili.com/3494352466741339">Alarm74554</a>
            创立的合集，且无(?)望对标鲨鱼周报，并由
            <a href="https://space.bilibili.com/3461564726250365">冷风</a>，
            <a href="https://space.bilibili.com/3546714254347012">寒月</a>
            协助剪辑
          </>
        }
      />
      
      <WeeklyReports />
    </section>
  );
}

export default News;
