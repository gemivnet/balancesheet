<script lang="ts">
  import { Button, Dialog } from 'stylesheet/svelte'
  import { view, dismissOffline } from '../store/game.svelte'

  function fmtDuration(total: number): string {
    const h = Math.floor(total / 3600)
    const m = Math.floor((total % 3600) / 60)
    const s = Math.floor(total % 60)
    return [h ? `${h}h` : '', m ? `${m}m` : '', `${s}s`]
      .filter(Boolean)
      .join(' ')
  }
</script>

{#if view.offline}
  <Dialog
    open
    title="While you were away"
    closeOutside
    onClose={dismissOffline}
  >
    <p>
      Your managers kept working for <strong
        >{fmtDuration(view.offline.seconds)}</strong
      >.
    </p>
    <p class="text-stat">+{view.offline.earnedText}</p>
    {#if view.offline.interestText}
      <p>
        Your loan grew by <strong>{view.offline.interestText}</strong> in interest.
      </p>
    {/if}
    {#snippet actions()}
      <Button variant="primary" onclick={dismissOffline}>Collect</Button>
    {/snippet}
  </Dialog>
{/if}
