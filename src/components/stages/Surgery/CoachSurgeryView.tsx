import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, LayoutGroup } from 'framer-motion';
import { useGameStore, SentenceChunk } from '../../../../store';
import { VideoWindow } from '../../shared/VideoWindow';
import { 
    Eye, GraduationCap, Scissors,
    Undo2, RotateCcw, Sparkles, MessageCircle, User
} from 'lucide-react';

// Jarvis 教学剧本配置
const SURGERY_TEACHING_SCRIPT = {
    observation: [
        {
            title: '观察模式',
            content: '当前处于观察模式。学生正在观看系统自动演示如何拆解复杂句子。',
            action: '建议：保持观察，让学生自主学习。'
        }
    ],
    teacher: [
        {
            step: 'init',
            title: '教师演示 - 第一步',
            content: '请点击句子中的修饰语部分（如 "that trained our team for three years"），向学生演示如何识别和移除修饰语。',
            action: '操作：点击左侧句子中的修饰语'
        },
        {
            step: 'removed_1',
            title: '教师演示 - 继续移除',
            content: '很好！继续移除其他修饰语，让学生看到句子核心逐渐显现的过程。',
            action: '话术建议："看，去掉修饰语后，句子的核心就是 \'The coach won many awards\'"'
        },
        {
            step: 'core_shown',
            title: '教师演示 - 总结',
            content: '现在句子核心已经清晰可见。可以向学生讲解：再长的句子，核心就是主语+谓语+宾语。',
            action: '下一步：点击【学生模式】让学生自己练习'
        }
    ],
    student: [
        {
            title: '学生练习中',
            content: '学生正在尝试自己识别和移除修饰语。观察他的操作，如果超过30秒未操作，可给予提示。',
            action: '监控中：如学生遇到困难，可随时切换回【教师模式】示范'
        }
    ]
};

/**
 * 教师端难句拆解组件 - 重构版
 * 参考单词阶段布局：左侧句子展示，右侧视频+控制台+Jarvis
 */
export const CoachSurgeryView: React.FC<{ isEmbedded?: boolean }> = ({ isEmbedded }) => {
    const { 
        surgeryMode, 
        setSurgeryMode, 
        restoreSentence,
        restoreChunk,
        surgeryChunks,
        removeChunk
    } = useGameStore();

    const [operationHistory, setOperationHistory] = useState<string[]>([]);
    const prevChunksRef = useRef<SentenceChunk[]>([]);

    // 教师只能在 'teacher' 模式下点击句子
    const isTeacherInteractive = surgeryMode === 'teacher';

    // 监听surgeryChunks变化，自动记录删除操作（支持学生模式）
    useEffect(() => {
        const prevChunks = prevChunksRef.current;
        const currentChunks = surgeryChunks;
        
        // 初始化：第一次运行时设置ref
        if (prevChunks.length === 0) {
            prevChunksRef.current = JSON.parse(JSON.stringify(currentChunks));
            return;
        }
        
        // 找出新删除的chunk
        const newlyRemovedIds: string[] = [];
        currentChunks.forEach(currentChunk => {
            const prevChunk = prevChunks.find(c => c.id === currentChunk.id);
            // 如果之前未删除，现在删除了，记录这个操作
            if (prevChunk && !prevChunk.isRemoved && currentChunk.isRemoved) {
                newlyRemovedIds.push(currentChunk.id);
            }
        });
        
        // 更新操作历史
        if (newlyRemovedIds.length > 0) {
            setOperationHistory(prev => [...prev, ...newlyRemovedIds]);
        }
        
        // 检测重置操作（所有chunk都恢复了）
        const allRestored = currentChunks.every(c => !c.isRemoved);
        const prevHadRemoved = prevChunks.some(c => c.isRemoved);
        if (allRestored && prevHadRemoved) {
            setOperationHistory([]);
        }
        
        // 更新ref（深拷贝）
        prevChunksRef.current = JSON.parse(JSON.stringify(currentChunks));
    }, [surgeryChunks]);

    // 获取当前Jarvis指引
    const getCurrentJarvisScript = () => {
        const removedCount = surgeryChunks.filter(c => c.isRemoved).length;
        const totalModifiers = surgeryChunks.filter(c => c.type === 'modifier').length;
        
        if (surgeryMode === 'observation') {
            return SURGERY_TEACHING_SCRIPT.observation[0];
        } else if (surgeryMode === 'teacher') {
            if (removedCount === 0) {
                return SURGERY_TEACHING_SCRIPT.teacher[0];
            } else if (removedCount < totalModifiers) {
                return SURGERY_TEACHING_SCRIPT.teacher[1];
            } else {
                return SURGERY_TEACHING_SCRIPT.teacher[2];
            }
        } else {
            return SURGERY_TEACHING_SCRIPT.student[0];
        }
    };

    const currentScript = getCurrentJarvisScript();

    // 处理句子块点击
    const handleChunkClick = (chunk: SentenceChunk) => {
        if (!isTeacherInteractive || chunk.type !== 'modifier') return;
        
        // 直接删除，操作历史会由useEffect自动记录
        removeChunk(chunk.id);
    };

    // 撤回上一步操作
    const handleUndo = () => {
        if (operationHistory.length === 0) return;
        
        // 从历史栈中取出最后一个删除的chunk ID
        const lastRemovedId = operationHistory[operationHistory.length - 1];
        
        // 恢复这个chunk
        restoreChunk(lastRemovedId);
        
        // 从历史栈中移除
        setOperationHistory(prev => prev.slice(0, -1));
    };

    return (
        <main 
            className="h-full w-full flex p-6 gap-6 overflow-hidden"
            style={{
                background: 'linear-gradient(135deg, rgba(0, 180, 238, 0.08) 0%, rgba(0, 180, 238, 0.12) 40%, rgba(253, 231, 0, 0.1) 70%, rgba(253, 231, 0, 0.15) 100%)'
            }}
        >
            {/* ====== 左侧 70%：难句展示区域 ====== */}
            <div className="flex-[7] flex items-center justify-center relative overflow-hidden">
                {/* 顶部状态标签 */}
                <div className="absolute top-6 left-1/2 -translate-x-1/2 bg-white/90 backdrop-blur border px-5 py-2 rounded-full shadow-sm text-sm font-bold flex items-center gap-2 z-10"
                     style={{ borderColor: 'rgba(0, 180, 238, 0.2)' }}>
                    {surgeryMode === 'observation' && (
                        <>
                            <Eye size={16} className="text-slate-400" />
                            <span className="text-slate-600">观察模式</span>
                        </>
                    )}
                    {surgeryMode === 'teacher' && (
                        <>
                            <GraduationCap size={16} style={{ color: '#00B4EE' }} />
                            <span style={{ color: '#00B4EE' }}>教师演示</span>
                        </>
                    )}
                    {surgeryMode === 'student' && (
                        <>
                            <Scissors size={16} style={{ color: '#FDE700' }} />
                            <span style={{ color: '#B39B00' }}>学生练习</span>
                        </>
                    )}
                </div>

                {/* 中央句子区域 */}
                <div className="relative z-10 w-full max-w-5xl px-8">
                    <LayoutGroup id="coach-sentence">
                        <motion.div layout className="flex flex-wrap justify-center items-center gap-x-3 gap-y-6">
                            <AnimatePresence mode="popLayout">
                                {surgeryChunks.filter(c => !c.isRemoved).map(c => (
                                    <motion.div 
                                        layout
                                        key={c.id}
                                        initial={{ opacity: 0, scale: 0.8 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ y: -30, opacity: 0, scale: 0.7, transition: { duration: 0.3 } }}
                                        onClick={() => handleChunkClick(c)}
                                        className={`
                                            relative px-3 py-2 rounded-xl transition-all duration-200
                                            text-3xl md:text-4xl font-serif font-bold tracking-tight
                                            ${c.type === 'modifier' && isTeacherInteractive 
                                                ? 'cursor-pointer hover:bg-white/60 hover:shadow-lg active:scale-95' 
                                                : ''
                                            }
                                            ${c.type === 'core' ? 'text-slate-900' : 'text-slate-700'}
                                        `}
                                        style={{
                                            textShadow: c.type === 'core' ? '0 2px 4px rgba(0,0,0,0.1)' : 'none'
                                        }}
                                    >
                                        {c.text}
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
                        {surgeryMode === 'teacher' && "点击修饰语部分可将其移除"}
                        {surgeryMode === 'student' && (
                            <div className="flex items-center justify-center gap-2">
                                <User size={16} style={{ color: '#FDE700' }} />
                                <span>学生正在操作中...</span>
                            </div>
                        )}
                        {surgeryMode === 'observation' && "观察学生操作"}
                    </motion.div>
                </div>
            </div>

            {/* ====== 右侧 30%：视频窗 + 控制台 + Jarvis ====== */}
            <div className="flex-[3] flex flex-col gap-4 h-full overflow-hidden">
                {/* 视频窗口 */}
                <VideoWindow
                    layoutId="coach-video"
                    className="relative w-full shrink-0 rounded-2xl shadow-2xl"
                    style={{ border: '2px solid rgba(0, 180, 238, 0.3)' }}
                />

                {/* 控制台 - 参考单词阶段设计 */}
                <div 
                    className="shrink-0 bg-white rounded-2xl shadow-sm p-4"
                    style={{ border: '1px solid rgba(0, 180, 238, 0.25)' }}
                >
                    <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">单词卡片控制</h3>
                    
                    {/* 模式按钮（3个） */}
                    <div className="grid grid-cols-3 gap-2 mb-3">
                        <button 
                            onClick={() => setSurgeryMode('observation')}
                            className={`py-2.5 rounded-xl font-bold text-xs flex flex-col items-center gap-1 transition-all ${
                                surgeryMode === 'observation' ? 'shadow-md' : 'shadow-sm hover:shadow-md'
                            }`}
                            style={surgeryMode === 'observation' ? {
                                backgroundColor: '#9CA3AF',
                                color: 'white'
                            } : {
                                backgroundColor: '#F3F4F6',
                                color: '#6B7280'
                            }}
                        >
                            <Eye size={16} />
                            <span>观察</span>
                        </button>
                        
                        <button 
                            onClick={() => setSurgeryMode('teacher')}
                            className={`py-2.5 rounded-xl font-bold text-xs flex flex-col items-center gap-1 transition-all ${
                                surgeryMode === 'teacher' ? 'shadow-md' : 'shadow-sm hover:shadow-md'
                            }`}
                            style={surgeryMode === 'teacher' ? {
                                backgroundColor: '#00B4EE',
                                color: 'white'
                            } : {
                                backgroundColor: 'rgba(0, 180, 238, 0.1)',
                                color: '#00B4EE',
                                border: '1px solid rgba(0, 180, 238, 0.2)'
                            }}
                        >
                            <GraduationCap size={16} />
                            <span>教师</span>
                        </button>
                        
                        <button 
                            onClick={() => setSurgeryMode('student')}
                            className={`py-2.5 rounded-xl font-bold text-xs flex flex-col items-center gap-1 transition-all ${
                                surgeryMode === 'student' ? 'shadow-md' : 'shadow-sm hover:shadow-md'
                            }`}
                            style={surgeryMode === 'student' ? {
                                backgroundColor: '#FDE700',
                                color: '#57585A'
                            } : {
                                backgroundColor: 'rgba(253, 231, 0, 0.1)',
                                color: '#B39B00',
                                border: '1px solid rgba(253, 231, 0, 0.3)'
                            }}
                        >
                            <Scissors size={16} />
                            <span>学生</span>
                        </button>
                    </div>
                    
                    {/* 功能按钮（2个） */}
                    <div className="grid grid-cols-2 gap-2">
                        <button 
                            onClick={restoreSentence}
                            className="py-2.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm hover:shadow-md"
                        >
                            <RotateCcw size={14} />
                            <span>重置</span>
                        </button>
                        
                        <button 
                            onClick={handleUndo}
                            disabled={operationHistory.length === 0}
                            className="py-2.5 bg-white hover:bg-slate-50 border border-slate-200 text-slate-700 rounded-xl font-bold text-xs flex items-center justify-center gap-1.5 transition-all shadow-sm hover:shadow-md disabled:opacity-40 disabled:cursor-not-allowed"
                        >
                            <Undo2 size={14} />
                            <span>撤回</span>
                        </button>
                    </div>
                </div>

                {/* Jarvis 助教 */}
                <div 
                    className="flex-1 bg-white rounded-2xl shadow-sm p-4 flex flex-col overflow-hidden min-h-0"
                    style={{ border: '1px solid rgba(0, 180, 238, 0.25)' }}
                >
                    {/* 标题 */}
                    <div className="flex items-center gap-2 mb-3 shrink-0">
                        <div className="w-7 h-7 rounded-lg flex items-center justify-center" 
                             style={{ background: 'linear-gradient(135deg, #00B4EE 0%, #0088CC 100%)' }}>
                            <Sparkles size={14} className="text-white" />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-slate-800">Jarvis 助教</h3>
                            <p className="text-[9px] text-slate-400 uppercase tracking-wider">智能教学引导</p>
                        </div>
                    </div>
                    
                    {/* 指引内容 */}
                    <div className="flex-1 flex flex-col overflow-y-auto min-h-0">
                        <div className="mb-3">
                            <div className="flex items-center gap-1.5 mb-1">
                                <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: '#00B4EE' }} />
                                <span className="text-[10px] font-bold uppercase tracking-wider" style={{ color: '#00B4EE' }}>
                                    {currentScript.title}
                                </span>
                            </div>
                            <p className="text-sm leading-relaxed text-slate-700">
                                {currentScript.content}
                            </p>
                        </div>
                        
                        <div className="mt-auto pt-3 border-t border-slate-100 shrink-0">
                            <div className="flex items-center gap-2 mb-1">
                                <MessageCircle size={12} style={{ color: '#00B4EE' }} />
                                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-wider">建议行动</span>
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed">
                                {currentScript.action}
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};
