const fontSizes=['标准','大','特大']
let fontIndex=[0,1,2].includes(data.fontIndex)?data.fontIndex:0
document.documentElement.dataset.reading=fontIndex
function fontSwitch(){
 fontIndex=(fontIndex+1)%fontSizes.length
 data.fontIndex=fontIndex
 document.documentElement.dataset.reading=fontIndex
 $('fontChoice').textContent='字号 '+fontSizes[fontIndex]
 save()
 notify('讲义和题目字号已设为'+fontSizes[fontIndex])
}
function fiveQuestions(){
 const candidates=BANK.map(q=>q.id)
 const first=shuffle(candidates.filter(id=>!data.work[id]))
 const more=shuffle(candidates.filter(id=>data.work[id]))
 practice(first.concat(more).slice(0,5),'5 题随练')
}
document.addEventListener('visibilitychange',()=>{if(document.hidden)save();else tick()})
