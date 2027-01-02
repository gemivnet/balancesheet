<script lang="ts">
  import { Button, Progress } from 'stylesheet/svelte'
  import { view, doClick } from '../store/game.svelte'

  interface Floaty {
    id: number
    text: string
    x: number
    y: number
  }

  let floaties = $state<Floaty[]>([])
  let seq = 0

  function handle(e: MouseEvent) {
    const text = doClick()
    const id = seq++
    const rect = (e.currentTarget as HTMLElement).getBoundingClientRect()
    floaties.push({
      id,
      text: '+' + text,
      // a key press has no pointer position: rise from the middle
      x: e.detail ? e.clientX - rect.left : rect.width / 2,
      y: e.detail ? e.clientY - rect.top : rect.height / 2,
    })
    setTimeout(() => {
      floaties = floaties.filter((f) => f.id !== id)
    }, 800)
  }

  const active = $derived(view.businesses.find((b) => b.active))
</script>

<section class="ss-stack">
  <div class="ss-muted ss-small">Working: {view.activeName || '—'}</div>
  <Button variant="primary" class="work" onclick={handle}>
    <span>Work</span>
    <Progress
      label="Work progress"
      value={active ? Math.round(active.progress * 100) : 0}
      max={100}
    />
    {#each floaties as f (f.id)}
      <span class="floaty" style="left:{f.x}px; top:{f.y}px">{f.text}</span>
    {/each}
  </Button>
  <p class="ss-hint">
    Click Work to earn. Buy units &amp; hire managers to earn while idle.
  </p>
</section>
