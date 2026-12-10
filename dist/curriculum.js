function installSyllabi(state) {
  if (state.syllabusVersion === 1) return false;
  for (const [index, book] of syllabi.entries()) {
    const sid = 'bsnt26-' + book.key;
    const fid = sid + '-pdf';
    state.subjects.push({id:sid, name:book.name, color:palette[index], icon:'✧'});
    const groups = new Map();
    for (const [i, lesson] of book.lessons.entries()) {
      if (!groups.has(lesson.group)) {
        const id = sid + '-group-' + groups.size;
        groups.set(lesson.group,id);
        state.topics.push({id,sid,name:lesson.group});
      }
      const sourcePage = book.key==='san' && i===4 ? '1–2' : book.key==='dt' && i===5 ? '1–2' : lesson.page;
      const body = '<p>Đề cương BSNT 2026 · '+esc(book.name)+' · Trang '+sourcePage+'</p><h3>Nội dung ôn tập</h3><ul>'+
        (lesson.scope.length ? lesson.scope : [lesson.name]).map(item=>'<li>'+esc(item)+'</li>').join('')+'</ul>';
      state.notes.push({id:sid+'-lesson-'+(i+1),sid,tid:groups.get(lesson.group),name:lesson.name,
        tags:'Đề cương BSNT 2026',body,created:today(),updated:today(),due:'',step:0,mastery:0,
        syllabusKey:book.key,sourceFile:fid,order:i+1});
    }
    state.files.push({id:fid,sid,tid:'',nid:'',kind:'PDF',ext:'pdf',name:'Đề cương BSNT 2026 – '+book.name+'.pdf',
      tags:'Đề cương ôn thi BSNT 2026',updated:today(),data:book.pdf});
  }
  state.syllabusVersion = 1;
  return true;
}

function curriculumPanel() {
  return '<section class="card curriculum"><h2>Đề cương BSNT 2026</h2>'+
    syllabi.map(book=>{
      const lessons=S.notes.filter(n=>n.syllabusKey===book.key).sort((a,b)=>a.order-b.order);
      const file=S.files.find(f=>f.id==='bsnt26-'+book.key+'-pdf');
      if(!lessons.length&&!file)return '';
      return '<details><summary><strong>'+esc(book.name)+'</strong><small> · '+lessons.length+' bài</small></summary>'+
        (file?btn(ic('book')+' Mở đề cương PDF','file',file.id,'link'):'')+
        lessons.map(n=>'<div class="syllabus-lesson">'+btn(n.order+'. '+esc(n.name),'note',n.id,'lesson-name')+
          btn(ic('cal')+' Lên lịch học','linkCal',n.id,'lesson-plan')+'</div>').join('')+'</details>';
    }).join('')+'</section>';
}
