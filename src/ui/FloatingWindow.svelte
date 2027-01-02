<script module lang="ts">
  let spawn = 0
</script>

<script lang="ts">
  import type { Snippet } from 'svelte'
  import { IconButton } from 'stylesheet/svelte'
  import { closeMenu, focusMenu } from '../store/game.svelte'

  let {
    id,
    title,
    z,
    children,
  }: { id: string; title: string; z: number; children: Snippet } = $props()

  const KEEP = 48 // px of the title bar that always stays on screen

  /** The status bar lies over the windows; a title bar under it can't be grabbed or closed. */
  function hudBottom(): number {
    return (
      document.querySelector('.game-hud')?.getBoundingClientRect().bottom ?? 0
    )
  }
  function moveTo(x: number, y: number) {
    px = Math.max(0, Math.min(x, innerWidth - KEEP * 2))
    py = Math.max(hudBottom(), Math.min(y, innerHeight - KEEP))
  }

  // Stagger each newly-opened window so they don't stack exactly.
  const slot = spawn++ % 6
  const openTop =
    Math.max(80, hudBottom() + 8) + (innerHeight < 600 ? 0 : slot * 32)
  let px = $state(70 + slot * 32)
  let py = $state(openTop)

  let dragging = false
  let sx = 0
  let sy = 0
  let ox = 0
  let oy = 0

  function down(e: PointerEvent) {
    focusMenu(id)
    const t = e.target as HTMLElement
    if (!t.closest('.fw-head') || t.closest('.fw-x')) return // drag only from the title bar
    dragging = true
    sx = e.clientX
    sy = e.clientY
    ox = px
    oy = py
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  function move(e: PointerEvent) {
    if (!dragging) return
    moveTo(ox + (e.clientX - sx), oy + (e.clientY - sy))
  }
  function up() {
    dragging = false
  }
</script>

<svelte:window onresize={() => moveTo(px, py)} />

<div
  class="float-win"
  role="dialog"
  aria-label={title}
  tabindex="-1"
  style="left:{px}px; top:{py}px; z-index:{40 + z}; --open-top:{openTop}px"
  onpointerdown={down}
  onpointermove={move}
  onpointerup={up}
  onpointerleave={up}
>
  <div class="fw-head">
    <h2 class="ss-panel-title">{title}</h2>
    <IconButton
      class="fw-x"
      icon="close"
      label="Close"
      variant="ghost"
      size="sm"
      onclick={() => closeMenu(id)}
    />
  </div>
  <div class="fw-body">
    {@render children()}
  </div>
</div>
