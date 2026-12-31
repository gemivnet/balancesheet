<script lang="ts">
  import { Button, KeyValue } from 'stylesheet/svelte'
  import { view, buyRental, buyDensity } from '../store/game.svelte'
  import UpgradeList from './UpgradeList.svelte'
</script>

<KeyValue
  rows={[
    ['City', view.city.tierName],
    ['Properties', view.city.rentalCount],
    ['Density', view.city.densityName],
    ['Rent', view.city.rentText],
  ]}
/>

<div class="ss-row">
  <Button
    variant="primary"
    onclick={buyRental}
    disabled={!view.city.canBuyRental}
  >
    Buy property · {view.city.rentalCostText}
  </Button>
  <Button onclick={buyDensity} disabled={!view.city.canBuyDensity}>
    {#if view.city.atMaxDensity}
      Max density reached
    {:else}
      Raise density · {view.city.densityCostText}
    {/if}
  </Button>
</div>

{#if view.city.rentUpgrades.length > 0}
  <section>
    <h3 class="ss-panel-title">Rent upgrades</h3>
    <UpgradeList upgrades={view.city.rentUpgrades} />
  </section>
{/if}

<p class="ss-hint">
  Properties pay rent every second — no manager needed. Raise <strong
    >density</strong
  > to redevelop your blocks into taller buildings (the map changes too); rents climb
  as your city grows into a metropolis.
</p>
