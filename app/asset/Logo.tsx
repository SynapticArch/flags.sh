import { useMantineColorScheme } from "@mantine/core";

/**
 * The brand's logo.
 */
export function Logo() {
    const { colorScheme } = useMantineColorScheme();
    const isDark = colorScheme === "dark";

    return (
        <svg 
            version="1.2" 
            xmlns="http://www.w3.org/2000/svg" 
            viewBox="0 0 1600 1600" 
            width="50" 
            height="50"
            style={{
                filter: isDark ? "drop-shadow(0 2px 4px rgba(0,0,0,0.3))" : "drop-shadow(0 2px 4px rgba(0,0,0,0.1))",
                transition: "all 0.3s ease"
            }}
        >
            {/* 背景渐变 */}
            <defs>
                <linearGradient id="bgGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={isDark ? "#1a1b1e" : "#f8f9fa"} />
                    <stop offset="50%" stopColor={isDark ? "#25262b" : "#e9ecef"} />
                    <stop offset="100%" stopColor={isDark ? "#2c2e33" : "#dee2e6"} />
                </linearGradient>
                <linearGradient id="innerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor={isDark ? "#25262b" : "#ffffff"} />
                    <stop offset="100%" stopColor={isDark ? "#2c2e33" : "#f8f9fa"} />
                </linearGradient>
                <linearGradient id="textGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#74b9ff" />
                    <stop offset="100%" stopColor="#0984e3" />
                </linearGradient>
            </defs>
            
            {/* 圆形背景 */}
            <circle 
                cx="800" 
                cy="800" 
                r="750" 
                fill="url(#bgGradient)"
                stroke={isDark ? "#3c3e42" : "#ced4da"}
                strokeWidth="2"
            />
            
            {/* 内圆 */}
            <circle 
                cx="800" 
                cy="800" 
                r="600" 
                fill="url(#innerGradient)"
                stroke={isDark ? "#4a4b4e" : "#e9ecef"}
                strokeWidth="1"
            />
            
            {/* 文本元素 - 使用渐变填充 */}
            <path 
                d="m320 666c0-41.4 33.6-75 75-75h250c41.4 0 75 33.6 75 75c0 41.4-33.6 75-75 75h-250c-41.4 0-75-33.6-75-75z" 
                fill="url(#textGradient)"
            />
            <path 
                d="m762 666c0-41.4 33.6-75 75-75h150c41.4 0 75 33.6 75 75c0 41.4-33.6 75-75 75h-150c-41.4 0-75-33.6-75-75z" 
                fill="url(#textGradient)"
            />
            <path 
                d="m1055 395c0-41.4 33.6-75 75-75h75c41.4 0 75 33.6 75 75c0 41.4-33.6 75-75 75h-75c-41.4 0-75-33.6-75-75z" 
                fill="url(#textGradient)"
            />
            <path 
                d="m862 395c0-41.4 33.6-75 75-75c41.4 0 75 33.6 75 75c0 41.4-33.6 75-75 75c-41.4 0-75-33.6-75-75z" 
                fill="url(#textGradient)"
            />
            <path 
                d="m320 395c0-41.4 33.6-75 75-75h350c41.4 0 75 33.6 75 75c0 41.4-33.6 75-75 75h-350c-41.4 0-75-33.6-75-75z" 
                fill="url(#textGradient)"
            />
        </svg>
    );
}
