// Savings belong to the owner. Entitlements and group cash are never copied into this account.
export const assets=[
 ['Mercan GT S',92000,'Kırmızı gövde · %25 daha hızlı ivmelenme'],
 ['Gümüşlük evi',310000,'Deniz manzaralı özel konut · üç dekor'],
 ['Ada 42',430000,'12 kişilik özel yat · konuk başına +1.400 ₺']
]
export const wallet=s=>s.personal||{balance:125000,paid:0,items:[0,0,0],car:0,yacht:0,decor:0}
export function dividend(s){
  const w=wallet(s)
  if(s.day<8||s.day-w.paid<7)return 0
  const profit=s.history.slice(-7).reduce((n,r)=>n+r.profit,0)
  return Math.max(0,Math.min(s.cash-500000,Math.floor(profit*.2)))
}
export function trade(s,i,E){
  if(s.over||s.away||!Number.isInteger(i))return false
  const w=wallet(s)
  if(i===3){
    const sum=dividend(s)
    if(!sum)return false
    E.book(s,'Yönetim kurulu · temettü',-sum)
    w.balance+=sum
    w.paid=s.day
  }else if(i>=4&&i<=6&&w.items[1]){
    w.decor=i-4
  }else if(assets[i]){
    const [name,cost]=assets[i]
    if(!w.items[i]){
      if(w.balance<cost)return false
      w.items[i]=1
      w.balance-=cost
      E.note(s,'Kişisel yatırım · '+name+' · '+E.money(cost))
    }else if(i===1)return false
    if(i===0)w.car=1-w.car
    if(i===2)w.yacht=1-w.yacht
  }else return false
  s.personal=w
  return true
}
export const chainCount=s=>1+s.owned.length+(s.bays||[]).filter(b=>b.live&&b.opens<=s.day).length
export const eligible=s=>!s.holding&&chainCount(s)>=3&&s.rating>=8.5&&s.cash>=1500000&&s.green>=14
export function incorporate(s,E){
  if(s.over||s.away||!eligible(s))return false
  E.book(s,'Marea Holding · merkezi satın alma',-500000)
  s.holding=s.day
  E.note(s,'Marea Holding kuruldu. Ana otelde servis, şubelerde genel gider %6 azaldı.')
  return true
}
export function valid(s){
  if(s.holding!==undefined&&(!Number.isInteger(s.holding)||s.holding<1||s.holding>s.day))return false
  if(s.personal===undefined)return true
  const w=s.personal
  return !!w&&Number.isSafeInteger(w.balance)&&w.balance>=0&&Number.isInteger(w.paid)&&w.paid>=0&&w.paid<=s.day&&
    Array.isArray(w.items)&&w.items.length===3&&w.items.every(n=>n===0||n===1)&&
    [0,w.items[0]].includes(w.car)&&[0,w.items[2]].includes(w.yacht)&&[0,1,2].includes(w.decor)
}
