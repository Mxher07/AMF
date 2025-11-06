import React, { useState, useEffect } from 'react';
import ReactMarkdown from 'react-markdown';


const Docs = () => {
    const [markdown, setMarkdown] = useState('');
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // 导入Docs.md文件
        import('./Docs.md')
            .then(res => {
                fetch(res.default)
                    .then(response => response.text())
                    .then(text => {
                        setMarkdown(text);
                        setLoading(false);
                    })
                    .catch(err => {
                        console.error("Failed to fetch Docs.md:", err);
                        setMarkdown("# 错误\n文档加载失败。");
                        setLoading(false);
                    });
            })
            .catch(err => {
                console.error("Failed to import Docs.md:", err);
                setMarkdown("# 错误\n文档模块导入失败。");
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div className="content frosted-glass">加载中...</div>;
    }

    return (
        <div className="content frosted-glass">
            <ReactMarkdown>{markdown}</ReactMarkdown>
        </div>
    );
};

export default Docs;
