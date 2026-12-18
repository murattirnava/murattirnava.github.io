// A missing extension list is a legacy two-storey hotel. Keep old room keys stable.
export const addition=74000
export const extra=(p,i)=>p.extraFloors?.[i]??0
export const height=(p,i)=>p.cells[i]===2?2+extra(p,i):1
export const validFloors=p=>p.extraFloors===undefined||
  (Array.isArray(p.extraFloors)&&p.extraFloors.length===9&&p.extraFloors.every((n,i)=>
    Number.isInteger(n)&&n>=0&&n<=(p.cells[i]===2?3:0)))
export function resize(p,i,n){
  if(!Number.isInteger(i)||p.cells[i]!==2||!Number.isInteger(n)||n<2||n>5)return false
  p.extraFloors??=Array(9).fill(0)
  p.extraFloors[i]=n-2
  if(!p.extraFloors.some(Boolean))delete p.extraFloors
  return true
}
export function swap(p,i,j){
  for(const a of [p.cells,p.extraFloors])if(a)[a[i],a[j]]=[a[j],a[i]]
}
// Reuse vertical extensions only on their own foundations. Moving one costs a rebuild.
export function extensionWork(p,old){
  return p.cells.reduce((cost,_,i)=>{
    const change=extra(p,i)-(old?extra(old,i):0)
    return cost+Math.abs(change)*(change>0?addition:8500)
  },0)
}
