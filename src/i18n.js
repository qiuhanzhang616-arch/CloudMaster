// 中英双语运行时（简体中文 / English）
let LANG = (() => { try { return localStorage.getItem('cm-lang') || 'zh'; } catch { return 'zh'; } })();
const EN = {
  // 顶部 / 通用
  '打开目录': 'Open menu', '学习面板': 'Dashboard', '手机预览': 'Preview', '我的笔记': 'Notes',
  'AI 专区': 'AI Hub', 'AI 笔记': 'AI Notes', 'HCIE 备考': 'HCIE Prep', 'HCIE 云服务架构师': 'HCIE Cloud Service Architect',
  '云服务架构师': 'Cloud Service Architect', '收藏课程': 'Bookmark', '已收藏': 'Saved', '收藏': 'Save',
  '连续 3 分钟无操作后自动停止计时': 'Auto-stops after 3 min idle',
  // 标签页
  '知识讲解': 'Lesson', '动手实操': 'Lab', '随堂练习': 'Quiz', '复习卡片': 'Cards',
  // 底部导航
  '目录': 'Menu', '学习': 'Learn', '实操': 'Lab', '练习': 'Quiz', '复习': 'Review',
  '面板': 'Home', '章节': 'Chapters', '章测': 'Exam', '错题': 'Mistakes',
  // 侧栏
  '章节目录': 'Chapters', '课程导航': 'Course Navigation', '学习工具': 'Tools', '我的学习': 'My Learning',
  '全部章节': 'All Chapters', '架构基础': 'Architecture Basics', '产品原理': 'Product Principles',
  '架构设计': 'Architecture Design', '迁移实施': 'Migration', '云上应用': 'Cloud Apps', '行业实践': 'Industry Practice',
  '章节练习': 'Chapter Quiz', '错题本': 'Mistakes', '到期复习': 'Due Review', '我的收藏': 'Favorites',
  '答案复核': 'Review Log', '题库索引': 'Question Index', '学习记录': 'Study Log',
  '全章练习': 'Whole-Chapter Practice', '全章测验': 'Full-Chapter Exam', '继续测验': 'Resume Exam',
  '章节测验': 'Chapter Exam', '今日学习': 'Today', '分钟': 'min', '天': 'd',
  // 首页
  '距目标考试还有': 'Days left', '每天': 'Daily', '学习目标': 'Goal', '继续学习': 'Continue', '开始学习': 'Start',
  '课程进度': 'Progress', '已完成课时': 'Lessons Done', '原题练习': 'Questions', '章测达标': 'Exams Passed',
  '查看计算方式': 'How it works', '查看题库': 'Open bank', '查看成绩': 'Scores', '课已读': 'read',
  '搜索章节、产品或课时': 'Search chapters, products, lessons',
  '没有匹配的课程，请更换关键词。': 'No matching course. Try another keyword.',
  '已完成': 'Completed', '继续本章': 'Continue', '课时明细': 'Details', '上次': 'Last', '已达标': 'Passed',
  '再测': 'Retake', '章测已达标': 'Chapter exam passed', '章测待达标': 'Chapter exam pending',
  '进度怎么算？': 'How is progress computed?', '控制台': 'Console', '文档': 'Docs',
  '讲义': 'Lesson', '练习': 'Quiz', '复习': 'Review',
  // 课程页
  '回到本章': 'Back to chapter', '约': '~', '课': 'Lesson', '记忆训练': 'Memory drill',
  '先主动回忆，再根据记忆难度安排复习。': 'Recall first, then schedule review by difficulty.',
  '合上讲义，试着回答': 'Close the notes and try to answer', '记笔记': 'Take notes',
  '进入实操': 'Go to Lab', '学完本课，去实操': 'Finish lesson, go to Lab',
  '模拟控制台': 'Simulated Console', '本地运行 · 不产生费用': 'Runs locally · free',
  '配置任务': 'Config Task', '请选择配置': 'Select…', '重置': 'Reset', '验证配置': 'Validate',
  '验证通过': 'Passed', '配置未通过': 'Not passed',
  '请根据各项下方的提示调整配置，再验证一次。': 'Adjust per the hints below and validate again.',
  '华为云实操指南 · 4 步': 'Huawei Cloud Hands-on Guide · 4 steps', '进入随堂练习': 'Go to Quiz',
  '记录观察': 'Record observation', '华为云观察任务': 'Huawei Cloud Observation Task',
  '试试 · 改变子网大小': 'Try it · change subnet size',
  // 练习 / 复习
  '章节复习': 'Chapter Review', '单选题': 'Single choice', '多选题': 'Multiple choice', '答对': 'Correct',
  '先选择答案和把握程度': 'Pick an answer and confidence', '提交答案': 'Submit', '下一题': 'Next',
  '查看结果': 'View result', '重新练习': 'Practice again', '去复习': 'Review', '回答正确': 'Correct',
  '再想一想': 'Try again', '答题把握': 'Confidence', '猜的': 'Guessed', '不确定': 'Unsure', '确定': 'Sure',
  '已掌握本题': 'Mastered', '已加入错题本及到期复习': 'Added to mistakes & due review',
  '参考答案': 'Answer', '先回忆，再翻面': 'Recall, then flip', '查看问题': 'See question',
  '点击翻看答案': 'Tap to flip', '根据回忆情况选择下次复习时间': 'Rate to schedule next review',
  '忘记': 'Forgot', '困难': 'Hard', '记得': 'Good', '轻松': 'Easy',
  '试着用自己的话解释，再对照答案找出遗漏。': 'Explain in your own words, then check the answer.',
  '已复习': 'Reviewed', '张卡片': 'cards', '暂时没有到期的卡片': 'No cards due', '复习全章': 'Review chapter',
  '下一课': 'Next lesson', '查看学习记录': 'Study log', '间隔复习': 'Spaced Review',
  '全部课程最近一次复习时间为': 'Last review of all courses', '先学习本课卡片，评分后就会自动安排下次复习。': 'Study the cards first; rating them schedules the next review.',
  // 弹窗与提示
  '我的收藏': 'Favorites', '我的笔记': 'Notes', '学习记录': 'Study Log', 'iPhone 预览': 'iPhone Preview',
  '完成条件': 'Completion Rules', '目标考试日': 'Target exam date', '每日目标（分钟）': 'Daily goal (min)',
  '保存目标': 'Save goal', '保存笔记': 'Save note', '删除': 'Delete', '关闭': 'Close',
  '在课程标题旁点「收藏」，就能在这里快速打开。': 'Tap “Save” near a lesson title to open it here.',
  '学习记录保存在当前浏览器。切到后台或连续 3 分钟无操作时，计时自动暂停。': 'Study log is stored in this browser. Timer pauses in background or after 3 min idle.',
  '记录想法，或先选中讲义文字再打开笔记…': 'Write your thoughts, or select lesson text first…',
  '先输入笔记内容': 'Enter a note first', '已保存在本机': 'Saved locally', '已加入我的收藏': 'Added to favorites',
  '已取消收藏': 'Removed from favorites', '目标已保存': 'Goal saved',
  '请填写日期和 5 至 720 的整数分钟数': 'Enter a valid date and goal 5–720 min', '删除这条笔记？': 'Delete this note?',
  '继续学习计时': 'Timer resumed', '已暂停学习计时': 'Timer paused',
  '其他窗口已更新学习记录，请刷新此页继续。': 'Another window updated the record. Refresh to continue.',
  '当前浏览器不支持保存，进度仅在本次打开时有效': 'This browser cannot save progress.',
};
function t(zh, en) { return LANG === 'en' ? (en != null ? en : (EN[zh] != null ? EN[zh] : zh)) : zh; }
function langBtn() {
  const label = LANG === 'en' ? 'EN' : '中';
  return `<button class="langBtn" onclick="toggleLang()" title="切换中文 / English" aria-label="Switch language">${label}</button>`;
}
function toggleLang() { setLang(LANG === 'en' ? 'zh' : 'en'); }
function setLang(l) {
  LANG = l;
  try { localStorage.setItem('cm-lang', l); } catch { /* ignore */ }
  document.documentElement.lang = l === 'en' ? 'en' : 'zh-CN';
  refreshLang();
}
function refreshLang() {
  try {
    const scr = (typeof screen !== 'undefined') ? screen : '';
    if (scr === 'ai' && typeof ai !== 'undefined' && ai.refresh) { ai.refresh(); return; }
    if (scr === 'paper') { showSession(); return; }
    if (scr === 'exam') { examIntro(selectedChapter); return; }
    if (scr === 'chapter') { openChapter(selectedChapter); return; }
    if (scr === 'home') { home(); return; }
    const md = (typeof mode !== 'undefined') ? mode : (typeof APP_MODE !== 'undefined' ? APP_MODE : '');
    if (scr === 'lesson' || md) { render(); return; }
    if (typeof home === 'function') { home(); return; }
    if (typeof render === 'function') { render(); }
  } catch (e) { /* ignore */ }
}
document.documentElement.lang = LANG === 'en' ? 'en' : 'zh-CN';try {
  document.head.insertAdjacentHTML('beforeend',
    '<style>.tools .langBtn{font:600 13px "Segoe UI",sans-serif;background:#eef3ff;color:#2659df;' +
    'border-radius:20px;min-width:36px;height:30px;padding:0 9px}.tools .langBtn:hover{background:#e2ebff}</style>');
} catch (e) { /* ignore */ }