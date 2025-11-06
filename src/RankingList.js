// RankingList.js
import React, { useState, useEffect, useRef } from 'react';
import './RankingList.css';

const RankingList = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [modalContent, setModalContent] = useState(null);
    const [currentImageIndex, setCurrentImageIndex] = useState(1);
    const [isPlaying, setIsPlaying] = useState(false);
    const audioRef = useRef(null);
    const progressRef = useRef(null);
    const backgroundIntervalRef = useRef(null);

    const totalImages = 8;

    // 预加载YAML处理库
    useEffect(() => {
        const loadYAMLLibrary = () => {
            return new Promise((resolve) => {
                if (window.jsyaml) {
                    resolve();
                    return;
                }
                const script = document.createElement('script');
                script.src = 'https://cdnjs.cloudflare.com/ajax/libs/js-yaml/4.1.0/js-yaml.min.js';
                script.onload = resolve;
                document.head.appendChild(script);
            });
        };

        const initializeApp = async () => {
            await loadYAMLLibrary();
            await loadLeaderboard();
            startBackgroundRotation();
        };

        initializeApp();

        return () => {
            if (backgroundIntervalRef.current) {
                clearInterval(backgroundIntervalRef.current);
            }
            if (audioRef.current) {
                audioRef.current.pause();
            }
        };
    }, []);

    // 加载用户数据
    const fetchUsers = async () => {
        try {
            const response = await fetch('users.yaml');
            if (!response.ok) throw new Error('无法读取用户数据');
            const text = await response.text();
            return window.jsyaml.load(text).users || [];
        } catch (e) {
            console.error('加载用户数据出错:', e);
            return [];
        }
    };

    // 排序用户
    const sortUsers = (users) => {
        return users.sort((a, b) => (b.ppscore * 2 + b.score) - (a.ppscore * 2 + a.score));
    };

    // 加载排行榜
    const loadLeaderboard = async () => {
        const usersData = await fetchUsers();
        const sortedUsers = sortUsers(usersData);
        setUsers(sortedUsers);
        setLoading(false);
    };

    // 背景轮换
    const startBackgroundRotation = () => {
        backgroundIntervalRef.current = setInterval(() => {
            setCurrentImageIndex(prev => (prev % totalImages) + 1);
        }, 6000);
    };

    // 生成用户头像
    const generateIcon = (name, icon) => {
        if (icon) {
            return <img src={icon} alt={name} className="user-icon" />;
        }
        return (
            <div className="default-icon">
                {name[0]}
            </div>
        );
    };

    // 格式化单条成绩
    const formatScore = (score) => {
        if (!score) return null;
        
        const parts = score.split(':');
        const title = parts[0];
        const level = parts[1];
        const stats = parts.slice(2, 9);
        const scoreValue = parts[9] || '0';
        const ppValue = parts[10] || '0';
        const mods = parts.length > 11 ? parts[11] : null;

        const colors = ["red", "orange", "yellow", "green", "yellow", "orange", "green2"];
        const statDisplays = stats.map((value, index) => (
            <span key={index} className={colors[index]}>{value}</span>
        ));

        const scoreDisplay = parseInt(scoreValue) < 0 ? 
            <span style={{ color: 'red' }}>-{Math.abs(scoreValue)}</span> : 
            <span>+{scoreValue}</span>;
        
        const ppDisplay = ppValue !== '0' ? 
            (parseInt(ppValue) < 0 ? 
                <span className="ppscr negative">{ppValue}</span> : 
                <span className="ppscr">+{ppValue}</span>) : 
            <span>+0</span>;

        let modsDisplay = null;
        if (mods && mods !== 'None') {
            const modList = mods.split(',');
            modsDisplay = (
                <div className="mods-container">
                    {modList.map(mod => (
                        <img 
                            key={mod}
                           src={require(`./Mods/${mod}.png`)}                          alt={mod}
                            className="mod-icon"
                        />
                    ))}
                </div>
            );
        }

        return (
            <div className="score-item">
                <div className="score-line">
                    <span className="score-title">{title}</span>
                    <img 
                        src={require(`./Icons/${level}.png`)}                     alt={level}
                        className="level-icon"
                    />
                </div>
                <div className="stats-line">
                    [{statDisplays}] {modsDisplay}
                </div>
                <div className="values-line">
                    {scoreDisplay} | {ppDisplay}
                </div>
            </div>
        );
    };

    // 显示头衔弹窗
    const showTitles = (titles) => {
        if (!titles || titles.length === 0) {
            setModalContent(
                <div>
                    <h2>头衔</h2>
                    <div>该用户没有头衔~</div>
                    <button onClick={() => setShowModal(false)}>关闭</button>
                </div>
            );
        } else {
            setModalContent(
                <div>
                    <h2>头衔</h2>
                    <div>
                        {titles.map((titleObj, index) => {
                            const [title, colorValue] = Object.entries(titleObj)[0];
                            let color;
                            if (/^#[0-9a-f]{6,8}$/i.test(colorValue)) {
                                color = colorValue;
                            } else {
                                switch(parseInt(colorValue)) {
                                    case 1: color = '#ff0000'; break;
                                    case 2: color = '#00ff00'; break;
                                    case 3: color = '#0000ff'; break;
                                    case 4: color = '#ffff00'; break;
                                    case 5: color = '#000000'; break;
                                    case 6: color = '#ffffff'; break;
                                    default: color = 'gold';
                                }
                            }
                            return (
                                <div key={index} style={{ color, textShadow: `0 0 5px ${color}` }}>
                                    {title}
                                </div>
                            );
                        })}
                    </div>
                    <button onClick={() => setShowModal(false)}>关闭</button>
                </div>
            );
        }
        setShowModal(true);
    };

    // 显示提交成绩弹窗
    const showSubmitModal = () => {
        setModalContent(
            <div>
                <h2>发送邮件至 2360881635@qq.com</h2>
                <p>标题: 成绩提交</p>
                <p>正文要求:</p>
                <ul>
                    <li>用户名:</li>
                    <li><strong>(谨慎填写，加在其他人身上就难崩了)</strong></li>
                    <li>曲名:</li>
                    <li>谱师:</li>
                    <li>精准度:</li>
                    <li><strong>(必须是XAcc)</strong></li>
                    <li>详细结果 [
                        <ul>
                            <li>空敲:</li>
                            <li>太快:</li>
                            <li>稍快:</li>
                            <li>完美:</li>
                            <li>稍慢:</li>
                            <li>太慢:</li>
                        </ul>
                        ]
                    </li>
                    <li>模组列表:</li>
                    <li><strong>(注:HR,DT,NC,HT这类模组请标明具体参数)</strong></li>
                    <li>角度判定(是/否):</li>
                    <li>判定(角度判定可为标):</li>
                    <li>首次投稿可提供头像 (PNG格式)</li>
                </ul>
                <p>- 提供视频，截图 (可以是链接)</p>
                <button onClick={() => setShowModal(false)}>关闭</button>
            </div>
        );
        setShowModal(true);
    };

    // 显示描述提示
    const showDescription = (title) => {
        const descriptions = {
            "Ranked": "合规成绩",
            "Waiting": "等待算分",
            "114514": "114514",
            "1145141919": "1145141919",
            "喵喵虫": "无",
            "1": "无"
        };
        
        const alert = document.createElement('div');
        alert.className = 'custom-alert';
        alert.textContent = descriptions[title] || "未知";
        document.body.appendChild(alert);
        setTimeout(() => {
            document.body.removeChild(alert);
        }, 3000);
    };

    // 音乐控制
    const togglePlayPause = () => {
        if (audioRef.current.paused) {
            audioRef.current.play();
            setIsPlaying(true);
        } else {
            audioRef.current.pause();
            setIsPlaying(false);
        }
    };

    const handleProgressChange = (e) => {
        if (audioRef.current) {
            audioRef.current.currentTime = (e.target.value / 100) * audioRef.current.duration;
        }
    };

    const updateProgress = () => {
        if (audioRef.current && progressRef.current) {
            progressRef.current.value = (audioRef.current.currentTime / audioRef.current.duration) * 100;
        }
    };

    // 用户组件
    const UserItem = ({ user, index }) => {
        const [showAllScores, setShowAllScores] = useState(false);

        const ppDisplay = user.ppscore < 0 ? 
            <span className="ppscr negative">{user.ppscore}</span> : 
            <span className="ppscr">{user.ppscore}</span>;

        return (
            <div className={`ue ${index === 0 ? 'rank-1' : index === 1 ? 'rank-2' : index === 2 ? 'rank-3' : ''}`}>
                {generateIcon(user.name, user.icon)}
                <span 
                    className={`nm ${user.p === 2 ? 'adm' : ''}`}
                    onClick={() => showTitles(user.TTX)}
                >
                    {user.name}
                </span>
                {user.lastt && user.lastt !== 'none' && (
                    <span 
                        className={`ttl ${user.lastt.toLowerCase()}`}
                        onClick={() => showDescription(user.lastt)}
                    >
                        {user.lastt}
                    </span>
                )}
                <div className="scr">
                    得分: {user.score} | {ppDisplay}
                </div>
                <div className="score-container">
                    <div className="recent-score">
                        <div className="score-title">
                            {showAllScores ? '全部成绩:' : '最近成绩:'}
                        </div>
                        {user.lastc && formatScore(user.lastc)}
                    </div>
                    {user.allc && user.allc !== "none" && (
                        <>
                            <div 
                                className="toggle-btn"
                                onClick={() => setShowAllScores(!showAllScores)}
                            >
                                {showAllScores ? '▲ 收起' : '▼ 全部成绩'}
                            </div>
                            {showAllScores && (
                                <div className="all-scores">
                                    {user.allc.map((score, idx) => (
                                        <div key={idx} className="score-item">
                                            {formatScore(score)}
                                            <hr />
                                        </div>
                                    ))}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>
        );
    };

    if (loading) {
        return <div className="loading">正在加载中...</div>;
    }

    return (
        <div 
            className="ranking-container"
            style={{
                backgroundImage: `url('http://MMXCawa.github.io/images/${currentImageIndex}.jpg')`
            }}
        >
            <div className="ct">
                <h1>AMF排行榜</h1>
                <h2>因为特殊原因:排行榜可能仅在周末接受成绩</h2>
                <h2>(某入也可能懒得提交)</h2>
                <h2>(分数计算为人工，有异议欢迎肘击)</h2>
                <div className="lb">
                    {users.map((user, index) => (
                        <UserItem key={user.name} user={user} index={index} />
                    ))}
                </div>
            </div>

            <div className="sm" onClick={showSubmitModal}>
                🤠提交成绩
            </div>

            <div id="version">版本号: V3.7</div>
            <div className="theme-toggle" onClick={() => document.body.classList.toggle('night-mode')}>
                🌌(没用)
            </div>

            <div className="music-controls">
                <button id="play-pause" onClick={togglePlayPause}>
                    {isPlaying ? '❙❙' : '▶︎'}
                </button>
                <input 
                    ref={progressRef}
                    type="range" 
                    id="progress" 
                    min="0" 
                    max="100" 
                    defaultValue="0"
                    onChange={handleProgressChange}
                />
                <audio 
                    ref={audioRef}
                    src="bgm.wav"
                    loop
                    onTimeUpdate={updateProgress}
                />
            </div>

            {showModal && (
                <div className="modal-overlay" onClick={() => setShowModal(false)}>
                    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                        {modalContent}
                    </div>
                </div>
            )}
        </div>
    );
};

export default RankingList;