<script lang="ts">
  import { IconButton } from 'stylesheet/svelte'
  import { view, openMenu } from '../store/game.svelte'
</script>

<header class="ss-bar game-hud">
  <span class="ss-brand">ASCII Tycoon</span>
  <span class="gh-cash text-page">{view.cashText}</span>
  <span>{view.incomeText}</span>
  <span class="ss-muted">Net {view.finance.netWorthText}</span>
  <div class="ss-bar-end">
    <span class="ss-muted ss-small"
      >{view.city.tierName} · rent {view.city.rentText}</span
    >
    <IconButton
      icon="gear"
      label="Settings"
      variant="ghost"
      onclick={() => openMenu('settings')}
    />
  </div>
</header>
