/* Tracks which page section is currently in view (scroll-spy).
  `ids` must be listed in the same order as they appear on the page.
 */
export const useActiveSection = (ids: string[]) => {
  const active = ref(ids[0])

  const update = () => {
    // reached the bottom of the page -> last section
    if (window.innerHeight + window.scrollY >= document.body.scrollHeight - 4) {
      active.value = ids[ids.length - 1]
      return
    }
    const line = window.innerHeight * 0.4
    let current = ids[0]
    for (const id of ids) {
      const el = document.getElementById(id)
      if (el && el.getBoundingClientRect().top <= line) current = id
    }
    active.value = current
  }

  let frame = 0
  const onScroll = () => {
    cancelAnimationFrame(frame)
    frame = requestAnimationFrame(update)
  }

  onMounted(() => {
    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll)
  })
  onBeforeUnmount(() => {
    cancelAnimationFrame(frame)
    window.removeEventListener('scroll', onScroll)
    window.removeEventListener('resize', onScroll)
  })

  return active
}
