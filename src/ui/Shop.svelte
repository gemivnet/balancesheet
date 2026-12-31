<script lang="ts">
  import { view } from '../store/game.svelte'
  import UpgradeList from './UpgradeList.svelte'
</script>

{#if view.upgrades.length === 0}
  <p class="ss-muted">
    No upgrades available yet — grow your businesses to unlock more.
  </p>
{:else}
  <UpgradeList upgrades={view.upgrades} />
{/if}
