import ReactFlow,{Background,Controls,MiniMap,Position} from 'reactflow'
import 'reactflow/dist/style.css'
import type {Skill} from '../types/skills'

type Props = {
  center:Skill, items:Skill[], current:Skill, done:string[],
  go:(s:Skill)=>void, color:(s:Skill)=>string
}

export default function SkillGraph({center,items,current,done,go,color}:Props){
  const half = Math.ceil(items.length/2)
  const nodes = [center,...items].map((s,i)=>{
    const left = i>half
    const size = left?items.length-half:half
    return {
      id:s.id,
      position:i?{x:left?-310:310,y:((i-1)%half-(size-1)/2)*92}:{x:0,y:0},
      type:i?'output':'default',
      targetPosition:left?Position.Right:Position.Left,
      sourcePosition:Position.Right,
      data:{label:(done.includes(s.id)?'✓ ':'')+s.name},
      style:{width:208,height:62,display:'grid',placeItems:'center',fontSize:15,fontWeight:600,
        borderRadius:15,border:'1.5px solid '+color(s),color:i?color(s):'#151427',
        background:!i?color(s):s===current? '#34354b':'#191f2e',cursor:'pointer'}
    }
  })
  // The central node receives edges on its left and sends them on its right.
  nodes.forEach((node,i)=>{if(i>half) node.type='input'})
  return <ReactFlow nodes={nodes} edges={items.map((s,i)=>({
    id:s.id,source:i<half?center.id:s.id,target:i<half?s.id:center.id,
    style:{stroke:color(s),strokeWidth:2,opacity:.7}
  }))} fitView fitViewOptions={{padding:.12,maxZoom:1.2}} minZoom={.15}
    nodesDraggable={false} nodesConnectable={false}
    onNodeClick={(_,node)=>go([center,...items].find(x=>x.id===node.id)!)}>
    <Background color="#35405a" gap={21}/>
    <Controls showInteractive={false}/>
    <MiniMap pannable zoomable nodeColor={n=>String(n.style?.color)} maskColor="#090e1988"/>
  </ReactFlow>
}
