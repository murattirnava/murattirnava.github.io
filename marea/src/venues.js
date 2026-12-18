// Small furniture modules use the floor's existing material and instance batches.
export function furnish(kind,x,{pool,upgrade=0,box,block,part,chair,pot,glow,oak,cloth,brass,fabric,dark,label}){
  const tile=0xf4f0e6,steel=0xa3b6bc
  const cylinder=(c,a,y,z,w,h)=>part('pole',c,x+a,y,z,w,h,w)
  function bouquet(a,y,z){
    cylinder(0x17656c,a,y+.16,z,.24,.32)
    for(let k=0;k<9;k++){
      const u=a+Math.sin(k*2.4)*.13,v=z+Math.cos(k*2.4)*.12
      cylinder(0x516a34,u,y+.37,v,.014,.24)
      part('oval',k%3?0xd54379:0xfce7e0,x+u,y+.52+.065*Math.sin(k),v,.19,.18,.17)
    }
  }
  if(kind==='dining'||kind==='spa'||kind==='pool'){
    const wall=kind==='dining'?0x0b4350:kind==='spa'?0x57493a:0x144f67
    box(x-2.07,1.98,-7.04,3.81,3.58,.088,wall)
    for(let k=0;k<16;k++){
      const u=x-3.81+k*.231
      box(u,1.98,-6.965,.068,3.56,.09,kind==='spa'?oak:wall)
    }
    for(const h of [.36,3.44])glow(x-2.07,h,-6.905,3.72,.023,.028)
    if(kind!=='pool')label(kind==='dining'?'M A R E A   /   E G E':'M A R E A   /   S P A',x-2.08,2.39,-6.87,2.76,.57)
    for(const side of [-1,1]){
      box(x+side*3.87,.71,-3.71,.073,1.06,6.66,wall)
      box(x+side*3.86,1.25,-3.71,.08,.048,6.66,brass)
    }
  }
  for(let k=0;k<upgrade;k++){
    const dx=x-2.65+k*.58
    cylinder(brass,dx-x,1.11,-6.82,.085,1.6)
    part('oval',brass,dx,1.57,-6.82,.49,.49,.14)
    glow(dx,1.57,-6.77,.18,.18,.05)
  }
  if(kind==='pool'){
    block(x,.32,-5.08,5.37,.39,3.24,tile)
    box(x,.531,-5.08,5.12,.04,3.01,pool?0x148b99:0x436273)
    for(let i=0;i<10;i++){
      box(x-2.35+i*.52,.552,-5.08,.018,.007,3,0x54cbc6)
      box(x,.552,-6.46+i*.305,5.12,.007,.015,0x54cbc6)
    }
    for(const side of [-1,1]){
      const a=side*3.1
      pot(x+a,-6.39)
      block(x+a,.38,-4.29,.77,.48,2.56,oak)
      box(x+a,.69,-4.29,.81,.16,2.59,tile)
      box(x+a,.79,-4.96,.79,.053,.67,0x196777)
      if(upgrade){
        for(const z of [-5.6,-2.93])cylinder(brass,a+side*.51,1.46,z,.07,2.6)
        for(let k=-3;k<=3;k++)box(x+a+k*.21,2.8,-4.24,.213,.12,2.88,k%2?tile:0x148b99)
      }
    }
    for(const a of [1.28,1.93])cylinder(brass,a,.79,-3.46,.075,.97)
    label(pool?'M A R E A   /   A Q U A':'B A K I M',x-1.86,2.05,-6.87,2.41,.42)
  }else if(kind==='dining'){
    for(const a of [-1.83,1.83]){
      block(x+a,.55,-4.46,.42,.79,.42,oak)
      cylinder(brass,a,.94,-4.46,1.93,.12)
      cylinder(tile,a,1.01,-4.46,1.89,.047)
      for(const sign of [-1,1]){
        chair(x+a,-4.46+1.37*sign,sign,fabric)
        const z=-4.46+.62*sign
        cylinder(0x25577c,a,1.047,z,.49,.027)
        cylinder(tile,a,1.069,z,.41,.025)
        for(let k=0;k<5;k++)part('oval',[0x76952c,0xc14422,0xf2e7c9][k%3],x+a+.083*Math.cos(k*1.26),1.11,z+.08*Math.sin(k*1.26),.099,.081,.095)
        for(const j of [-1,1])box(x+a+j*.32,1.059,z,.031,.021,.36,brass)
        cylinder(0x92cbd2,a+.31,1.154,z-.22*sign,.134,.225)
        cylinder(brass,a-.42,1.14,z-.26*sign,.13,.21)
        glow(x+a-.42,1.29,z-.26*sign,.04,.098,.04)
      }
      bouquet(a,1.03,-4.46)
      if(upgrade)for(const side of [-1,1])part('oval',0xe6b24a,x+a,1.113,-4.46+side*.62,.26,.084,.21)
    }
    for(let k=0;k<13;k++){
      const u=x-2.7+k*.45
      part('pole',brass,u,3.42,-4.28,.015,.64,.015)
      part('oval',0xc99f5c,u,3.09,-4.28,.34,.42,.34)
      glow(u,2.91,-4.28,.12,.06,.12)
    }
    pot(x-3.32,-6.51)
    pot(x+3.32,-6.51)
  }else if(kind==='kitchen'){
    block(x,.65,-4.39,4.63,1,1.31,steel)
    box(x,1.19,-4.39,4.78,.13,1.42,tile)
    for(let i=-2;i<=2;i++){
      box(x+i*.9,.65,-3.72,.81,.83,.075,i%2?oak:fabric)
      box(x+i*.9,.94,-3.66,.39,.04,.075,brass)
    }
    for(const a of [-1.71,-.86]){
      cylinder(dark,a,1.29,-4.45,.72,.07)
      cylinder(steel,a,1.48,-4.45,.56,.36)
      cylinder(brass,a,1.67,-4.45,.58,.044)
      cylinder(dark,a,1.72,-4.45,.11,.073)
    }
    box(x-1.28,2.85,-4.44,2.29,.26,1.3,steel)
    box(x-1.28,3.35,-4.44,1.2,.76,.74,dark)
    glow(x-1.28,2.7,-3.94,1.98,.03,.04)
    box(x+1.03,1.28,-4.38,1.68,.067,.86,oak)
    for(let k=0;k<15;k++)
      part('oval',[0xda4027,0x81a443,0xf2b837][k%3],x+.4+(k%5)*.3,1.43,-4.63+Math.floor(k/5)*.23,.22,.22,.21)
    for(const sign of [-1,1])block(x+sign*3.39,1.31,-5.48,.91,2.38,2.16,steel)
  }else if(kind==='spa'){
    for(const a of [-1.68,1.68]){
      block(x+a,.62,-4.69,1.39,.84,3.14,oak)
      box(x+a,1.09,-4.69,1.48,.16,3.21,tile)
      box(x+a,1.19,-3.84,1.5,.058,.94,0x2e857c)
      for(let j=0;j<3;j++)part('pole',cloth,x+a,1.3,-5.89+j*.265,.26,1.07,.26,0,0,Math.PI/2)
      pot(x+a*1.85,-5.82)
      for(let j=0;j<5;j++){
        const z=-5.54+j*.6
        cylinder(0xc4955b,a*1.77,.48,z,.24,.65)
        glow(x+a*1.77,.88,z,.07,.17,.07)
      }
    }
    bouquet(0,.18,-6.19)
  }else if(kind==='lounge'){
    block(x-1.03,.47,-5.43,3.61,.64,1.07,fabric)
    box(x-1.03,.998,-5.92,3.61,.97,.28,fabric)
    for(const a of [-1,1]){
      box(x-1.03+1.69*a,.9,-5.38,.29,.61,1.08,fabric)
      part('oval',cloth,x-1.03+a*1.07,1.06,-5.66,.82,.68,.34)
    }
    block(x-.94,.49,-3.69,2.19,.13,1.04,oak)
    for(const a of [-1,1]) box(x-.94+a*.86,.32,-3.69,.08,.32,.75,brass)
    bouquet(-.62,.55,-3.67)
    chair(x+1.82,-4.92,-1)
    pot(x+3.17,-5.17)
    pot(x-3.24,-3.61)
    label('G Ü M Ü Ş L Ü K',x-2.1,2.08,-6.97,2.27,.46)
  }
}
