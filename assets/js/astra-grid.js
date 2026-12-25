(() => {
  const demo = document.getElementById('patch-demo')
  const controls = demo.querySelector('.shift-controls')
  const x = controls.querySelector('#shift-x')
  const y = controls.querySelector('#shift-y')
  const square = demo.querySelector('.pair > div:last-child .square')
  const dots = demo.querySelectorAll('circle')

  // The first frame is constant, so both its variance and covariance are zero.
  function difference(changedPixels) {
    const p = changedPixels / 1024
    const mean = 96 + 36 * p
    const variance = 36 * 36 * p * (1 - p)
    const luminance = (2 * 96 * mean + 6.5025) / (96 * 96 + mean * mean + 6.5025)
    return 1 - luminance * 58.5225 / (variance + 58.5225)
  }

  function draw() {
    const dx = x.valueAsNumber
    const dy = y.valueAsNumber
    square.setAttribute('x', dx)
    square.setAttribute('y', dy)
    x.nextElementSibling.querySelector('output').value = dx
    y.nextElementSibling.querySelector('output').value = dy

    // The 64px square overlaps three 32px spans on each axis.
    const widths = [32 - dx, 32, dx]
    const heights = [32 - dy, 32, dy]
    let count = 0
    dots.forEach((dot, i) => {
      const area = widths[i % 3] * heights[Math.floor(i / 3)]
      const kept = difference(area) > 0.05
      dot.setAttribute('display', kept ? 'inline' : 'none')
      if (kept) count++
    })
    const total = count + 2
    demo.querySelector('#changed-count').textContent = count
    demo.querySelector('#kept-count').textContent = total
    demo.querySelector('#extra-tokens').textContent = Math.floor(6 * total / 5) - 2
  }

  controls.addEventListener('input', draw)
  controls.querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
      const offsets = button.dataset.offset.split(',')
      x.value = offsets[0]
      y.value = offsets[1]
      draw()
    })
  })
  draw()
  controls.hidden = false
})()
