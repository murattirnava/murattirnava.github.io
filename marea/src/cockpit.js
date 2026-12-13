import * as T from 'three'
// Frame in camera space. Keep the wheel, instrument hood and windscreen pillars
// in the same perspective projection as the town on wide and narrow displays.
export function cabin(camera) {
  const dash=new T.Group()
  camera.add(dash)
  const black=new T.MeshPhongMaterial({color:0x18212b,shininess:16}),
    leather=new T.MeshPhongMaterial({color:0x583623,shininess:9}),
    rim=new T.MeshPhongMaterial({color:0xb9aca0,shininess:78}),
    ink=new T.MeshBasicMaterial({color:0x06121c}),
    cyan=new T.MeshBasicMaterial({color:0x79efdc}),
    amber=new T.MeshBasicMaterial({color:0xffc066})
  const add=(parent,geo,mat,x,y,z)=>{
    const m=new T.Mesh(geo,mat)
    m.position.set(x,y,z)
    parent.add(m)
    return m
  }
  const box=(p,m,x,y,z,w,h,d)=>add(p,new T.BoxGeometry(w,h,d),m,x,y,z)
  const oval=(p,m,x,y,z,w,h,d)=>{
    const a=add(p,new T.SphereGeometry(1,32,12),m,x,y,z)
    a.scale.set(w,h,d)
    return a
  }
  const glass=new T.Group()
  dash.add(glass)
  for(const sign of [-1,1]) {
    box(glass,black,sign*1.01,.13,-.96,.12,1.7,.12).rotation.z=-sign*.39
    box(glass,rim,sign*.958,.13,-.949,.012,1.7,.055).rotation.z=-sign*.39
  }
  box(glass,black,0,.555,-1,2.5,.137,.14)
  oval(dash,black,0,-.57,-1.04,2.52,.276,.254)
  box(dash,leather,0,-.54,-.82,4,.32,.09)
  box(dash,rim,0,-.392,-.765,4,.011,.015)
  box(dash,cyan,0,-.411,-.765,4,.003,.012)
  const driver=new T.Group()
  dash.add(driver)
  oval(driver,black,0,-.354,-.87,.309,.147,.08)
  const needles=[]
  for(const sign of [-1,1]){
    const g=new T.Group()
    driver.add(g)
    g.position.set(sign*.098,-.299,-.789)
    add(g,new T.CircleGeometry(.076,40),ink,0,0,0)
    add(g,new T.TorusGeometry(.075,.003,6,40),rim,0,0,0)
    const marks=[]
    for(let i=0;i<=30;i++){
      const a=(i/30-.5)*4.58
      for(const r of [.068,i%5?.063:.054])marks.push(r*Math.sin(a),r*Math.cos(a),.003)
    }
    const ticks=new T.BufferGeometry()
    ticks.setAttribute('position',new T.Float32BufferAttribute(marks,3))
    g.add(new T.LineSegments(ticks,new T.LineBasicMaterial({color:0x9df7ee})))
    const needle=new T.Group()
    g.add(needle)
    box(needle,amber,0,.029,.006,.004,.059,.003)
    needles.push(needle)
    add(g,new T.CircleGeometry(.009,12),rim,0,0,.01)
  }
  const wheel=new T.Group()
  driver.add(wheel)
  wheel.position.set(0,-.298,-.566)
  add(wheel,new T.TorusGeometry(.183,.018,10,56),black,0,0,0)
  add(wheel,new T.TorusGeometry(.173,.002,5,48),rim,0,0,.013)
  for(const a of [0,Math.PI,-Math.PI/2]){
    const arm=new T.Group()
    wheel.add(arm)
    arm.rotation.z=a
    box(arm,black,.106,0,.002,.15,.038,.02)
    box(arm,rim,.112,.013,.014,.106,.005,.003)
  }
  oval(wheel,black,0,0,.023,.077,.061,.015)
  box(wheel,amber,0,.182,.018,.01,.032,.003)
  box(dash,black,.405,-.341,-.78,.33,.123,.022)
  for(let i=0;i<5;i++) box(dash,rim,.405,-.305-i*.017,-.766,.3,.003,.006)
  return (state,on)=>{
    dash.visible=on
    if(!on)return
    const scale=Math.tan(camera.fov*Math.PI/360)*2
    dash.scale.set(scale,scale,1)
    glass.scale.x=camera.aspect/2
    driver.position.x=-Math.min(.19,camera.aspect*.07)
    wheel.rotation.z=-(state.steering||0)*3.5
    needles.forEach((a,i)=>a.rotation.z=2.29-Math.min(4.58,Math.abs(state.speed||0)*(i?.173:.134)+(i?.45:0)))
  }
}
