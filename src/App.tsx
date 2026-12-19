import { useState } from 'react'
import { skills } from './data/skills'
import { expand } from './data/topics'
import SkillGraph from './components/SkillGraph'
import type { Skill } from './types/skills'

const all = [...skills,...expand(skills)]
const root = skills[0]
const branches = skills.filter(s=>s.parentId===root.id)
const colors = ['#a598ff','#60c8ff','#55dbbc','#8bdd84','#f6ba67','#fb879d','#66dce9','#da91fe','#f69564','#9eaefe']
function children(s:Skill){return all.filter(x=>x.parentId===s.id)}
const leaves = all.filter(s=>!children(s).length)
function path(s:Skill):Skill[]{
  const parent = all.find(x=>x.id===s.parentId)
  return parent ? [...path(parent),s] : [s]
}
const key = 'analytics.skills.progress'
function read():string[]{
  try {
    const saved = JSON.parse(localStorage.getItem(key)||'[]')
    return leaves.filter(s=>Array.isArray(saved)&&saved.includes(s.id)).map(s=>s.id)
  } catch {return []}
}

export default function App(){
  const [current,go] = useState(root)
  const [q,search] = useState('')
  const [level,setLevel] = useState('')
  const [priority,setPriority] = useState('')
  const [done,setDone] = useState(read)
  const [warning,warn] = useState(false)
  const matches = leaves.filter(s=>
    (!level||s.levels.some(l=>l===level)) &&
    (!priority||s.interview.some(p=>p===priority)) &&
    path(s).some(x=>(x.name+' '+x.description).toLowerCase().includes(q.trim().toLowerCase())))
  const trail = path(current)
  const center = children(current).length ? current : trail[trail.length-2]
  const visible = new Set(matches.flatMap(s=>path(s)))
  const items = children(center).filter(s=>visible.has(s))
  const color = (s:Skill)=>colors[branches.findIndex(b=>b.category===s.category)]||'#b7afff'
  function toggle(){
    const next = done.includes(current.id)?done.filter(id=>id!==current.id):[...done,current.id]
    setDone(next)
    try {localStorage.setItem(key,JSON.stringify(next))} catch {warn(true)}
  }
  return <main>
    <header><strong><i>✳</i> Карта навыков аналитика</strong>
      <label>Освоено {done.length} из {leaves.length} <progress value={done.length} max={leaves.length}/></label>
    </header>
    <aside>
      <input type="search" placeholder="Поиск навыка…" aria-label="Поиск навыка" value={q} onChange={e=>{search(e.target.value);go(root)}}/>
      <div className="filters">
        <select aria-label="Уровень" value={level} onChange={e=>{setLevel(e.target.value);go(root)}}>
          <option value="">Все уровни</option>{['Junior','Middle','Senior','Staff'].map(l=><option value={l.toLowerCase()} key={l}>{l}</option>)}
        </select>
        <select aria-label="Для собеседования" value={priority} onChange={e=>{setPriority(e.target.value);go(root)}}>
          <option value="">Собеседование</option><option value="mandatory">Обязательно</option><option value="recommended">Желательно</option>
        </select>
      </div>
      <h4>{q.trim()?'Результаты':'Направления'} · {matches.length}<button onClick={()=>{go(root);search('');setLevel('');setPriority('')}}>Сбросить</button></h4>
      <nav>{(q.trim()?matches:branches).map(s=><button key={s.id} disabled={!visible.has(s)} aria-pressed={trail.includes(s)} onClick={()=>go(s)}>
        <span style={{color:color(s)}}>●</span>{s.name}<small>{q.trim()?branches.find(b=>b.category===s.category)?.name:matches.filter(x=>x.category===s.category).length}</small>
      </button>)}</nav>
    </aside>
    <section>
      <div className="crumb">{trail.map(s=><button key={s.id} onClick={()=>go(s)}>{s===root?'Вся карта':s.name}</button>)}</div>
      {items.length?<SkillGraph key={center.id+items.map(x=>x.id).join()} {...{center,items,go,color,current,done}}/>:<p>Нет совпадений. Измените запрос или сбросьте фильтры.</p>}
      {current!==root && <footer>
        <button className="close" aria-label="Назад" onClick={()=>go(trail[trail.length-2])}>×</button>
        <strong style={{color:color(current)}}>{current.name}</strong>
        <p>{current.description}</p>
        {current!==center && <><button className="mark" onClick={toggle}>{done.includes(current.id)?'✓ Освоено':'Отметить освоенным'}</button>
        {current.levels.join(' · ')} / {current.interview.includes('mandatory')?'Обязательно':'Желательно'} для собеседования</>}
        {warning && <p>Прогресс сохранён только до перезагрузки страницы.</p>}
      </footer>}
    </section>
  </main>
}
