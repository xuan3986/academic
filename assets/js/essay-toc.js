(() => {
  const toc = document.querySelector('aside details')
  const links = [...toc.querySelectorAll('a[href^="#"]')]
  const headings = links.map(link => document.getElementById(decodeURIComponent(link.hash.slice(1))))
  if (!links.length || headings.some(heading => !heading)) return
  const chapter = toc.querySelector('.position')
  const list = toc.querySelector('nav')
  const mobile = matchMedia('(max-width: 960px)')
  let current = -1

  function followHeading() {
    if (!toc.open || list.contains(document.activeElement) || list.matches(':hover')) return
    const item = links[current].getBoundingClientRect()
    const area = list.getBoundingClientRect()
    if (item.top < area.top) list.scrollTop += item.top - area.top
    if (item.bottom > area.bottom) list.scrollTop += item.bottom - area.bottom
  }

  function update() {
    const threshold = mobile.matches ? 92 : 52
    let next = 0
    for (let i = 1; i < headings.length; i++) {
      if (headings[i].getBoundingClientRect().top > threshold) break
      next = i
    }
    if (Math.ceil(window.scrollY + window.innerHeight) >= document.documentElement.scrollHeight - 2) {
      next = links.length - 1
    }
    if (next === current) return
    if (current >= 0) links[current].removeAttribute('aria-current')
    current = next
    links[current].setAttribute('aria-current', 'location')
    chapter.textContent = (current + 1) + ' / ' + links.length
    followHeading()
  }

  function layout() {
    toc.open = !mobile.matches
    document.documentElement.classList.add('has-toc')
    update()
  }
  list.addEventListener('click', event => {
    if (mobile.matches && event.target.closest('a')) toc.open = false
  })
  toc.addEventListener('toggle', followHeading)
  mobile.addEventListener('change', layout)
  window.addEventListener('scroll', update, {passive: true})
  window.addEventListener('resize', update)
  layout()
})()
