import React from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { useGameStore, SentenceChunk } from '../../../../store';
import { VideoWindow } from '../../shared/VideoWindow';
import { Eye, GraduationCap, Scissors } from 'lucide-react';

/**
 * 学生端难句拆解组件 - 重构版
 * 参考单词阶段布局：句子直接显示在背景上，右侧视频窗
 */
export const StudentSurgeryView: React.FC<{ isEmbedded?: boolean }> = ({ isEmbedded }) => {
    const { 
        surgeryChunks, 
        surgeryMode, 
        removeChunk, 
        triggerChunkShake
    } = useGameStore();

    // 严格模式：只有在 'student' 模式下学生才能交互
    const isInteractive = surgeryMode === 'student';

    // 核心交互逻辑
    const handleChunkClick = (chunk: SentenceChunk) => {
        if (!isInteractive) return;

        if (chunk.type === 'modifier') {
            removeChunk(chunk.id);
        } else {
            triggerChunkShake(chunk.id);
        }
    };

    return (
        <main 
            className="h-full w-full flex items-center justify-center p-8 relative overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, rgba(0, 180, 238, 0.08) 0%, rgba(0, 180, 238, 0.12) 40%, rgba(253, 231, 0, 0.1) 70%, rgba(253, 231, 0, 0.15) 100%)'
            }}
        >
            {/* 顶部状态提示 */}
            <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur border px-5 py-2 rounded-full shadow-sm text-sm font-bold text-slate-700 flex items-center gap-2 z-10"
                 style={{ borderColor: 'rgba(0, 180, 238, 0.2)' }}>
                {surgeryMode === 'observation' && (
                    <>
                        <Eye size={16} className="text-slate-400" />
                        <span>观察模式</span>
                    </>
                )}
                {surgeryMode === 'teacher' && (
                    <>
                        <GraduationCap size={16} style={{ color: '#00B4EE' }} />
                        <span>教师演示中...</span>
                    </>
                )}
                {surgeryMode === 'student' && (
                    <>
                        <Scissors size={16} className="animate-pulse" style={{ color: '#FDE700' }} />
                        <span>尝试移除修饰语！</span>
                    </>
                )}
            </div>

            {/* 中央句子区域 - 直接显示在背景上 */}
            <div className="relative z-10 w-full max-w-5xl">
                <LayoutGroup id="student-sentence">
                    <motion.div 
                        layout 
                        className="flex flex-wrap justify-center items-center gap-x-3 gap-y-6"
                    >
                        <AnimatePresence mode="popLayout">
                            {surgeryChunks.filter(c => !c.isRemoved).map((chunk) => (
                                <motion.div
                                    layout
                                    key={chunk.id}
                                    initial={{ opacity: 0, scale: 0.8 }}
                                    animate={{ 
                                        opacity: 1, 
                                        scale: 1, 
                                        x: chunk.shake ? [0, -5, 5, -5, 5, 0] : 0,
                                        color: chunk.shake ? '#EF4444' : '#1e293b' 
                                    }}
                                    exit={{ 
                                        y: -50, 
                                        opacity: 0, 
                                        scale: 0.8, 
                                        transition: { duration: 0.3 } 
                                    }}
                                    transition={{ 
                                        layout: { type: "spring", stiffness: 300, damping: 25 } 
                                    }}
                                    onClick={() => handleChunkClick(chunk)}
                                    className={`
                                        relative px-3 py-2 rounded-xl transition-all duration-200
                                        text-4xl md:text-5xl lg:text-6xl font-serif font-bold tracking-tight
                                        ${isInteractive 
                                            ? 'cursor-pointer' 
                                            : 'cursor-default'
                                        }
                                        ${isInteractive && chunk.type === 'modifier' 
                                            ? 'hover:bg-white/60 hover:shadow-lg' 
                                            : ''
                                        }
                                        ${chunk.type === 'core' ? 'text-slate-900' : 'text-slate-700'}
                                        ${chunk.shake ? '!text-red-500' : ''}
                                    `}
                                    style={{
                                        textShadow: chunk.type === 'core' ? '0 2px 4px rgba(0,0,0,0.1)' : 'none'
                                    }}
                                >
                                    {chunk.text}
                                    
                                    {/* 学生模式下的提示指示器 */}
                                    {isInteractive && chunk.type === 'modifier' && (
                                        <motion.div 
                                            initial={{ opacity: 0, y: -5 }}
                                            whileHover={{ opacity: 1, y: -10 }}
                                            transition={{ duration: 0.2 }}
                                            className="absolute -top-8 left-1/2 -translate-x-1/2 text-xs font-sans font-bold px-3 py-1 rounded-full whitespace-nowrap shadow-lg"
                                            style={{ 
                                                backgroundColor: '#00B4EE',
                                                color: 'white'
                                            }}
                                        >
                                            点击移除
                                        </motion.div>
                                    )}
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </LayoutGroup>
                
                {/* 底部提示 */}
                <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5 }}
                    className="mt-12 text-center text-slate-500 text-base font-medium"
                >
                    {surgeryMode === 'student' 
                        ? "点击修饰语部分来简化句子" 
                        : "等待教师指令..."}
                </motion.div>
            </div>

            {/* 右上角视频窗 - 固定位置 */}
            <VideoWindow
                layoutId="student-video"
                className="absolute top-6 right-6 w-72 z-50 rounded-2xl shadow-2xl"
                placeholderText="老师视频连线中..."
                style={{ border: '2px solid rgba(0, 180, 238, 0.3)' }}
            />
        </main>
    );
};
