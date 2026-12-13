import * as T from 'three'
export function gallery(layer, onLoad) {
  const group = new T.Group()
  group.position.set(-14.85, 5.75, -13.33)
  const prints = []
  const box = (x, y, z, w, h, d, col) => {
    const m = new T.Mesh(
      new T.BoxGeometry(w, h, d),
      new T.MeshStandardMaterial({ color: col, roughness: 0.45, metalness: 0.34 }),
    )
    group.add(m)
    m.position.set(x, y, z)
  }
  box(0, -0.08, 0, 3.12, 1.92, 0.075, 0xc39253)
  box(0, -0.08, 0.044, 3.07, 1.87, 0.032, 0x152630)
  const atlas = new T.TextureLoader().load('assets/ani.webp', onLoad)
  atlas.colorSpace = T.SRGBColorSpace
  for (let i = 0; i < 6; i++) {
    const x = ((i % 3) - 1) * 0.937,
      y = 0.377 - 0.84 * Math.floor(i / 3)
    box(x, y, 0.076, 0.762, 0.762, 0.053, 0xedc887)
    box(x, y, 0.103, 0.727, 0.727, 0.016, 0x37271f)
    const g = new T.PlaneGeometry(0.693, 0.693)
    const uv = g.getAttribute('uv')
    for (let j = 0; j < uv.count; j++) {
      uv.setXY(
        j,
        ((i % 3) + 0.013 + uv.getX(j) * 0.974) / 3,
        (1 - Math.floor(i / 3) + 0.013 + uv.getY(j) * 0.974) / 2,
      )
    }
    const m = new T.Mesh(g, new T.MeshBasicMaterial({ map: atlas }))
    m.position.set(x, y, 0.121)
    group.add(m)
    prints.push(m)
  }
  layer.add(group)
  return (keys) => {
    group.visible = !!keys
    prints.forEach((m, i) => (m.visible = !!(keys & (1 << i))))
  }
}
