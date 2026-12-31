<script lang="ts">
  import { Button } from 'stylesheet/svelte'
  import { view, buyShares, sellAll } from '../store/game.svelte'
  import type { InstrumentRow } from '../store/game.svelte'
</script>

{#snippet instrument(r: InstrumentRow)}
  <li>
    <div class="item">
      <div class="item-head">
        <strong title={r.name}>{r.ticker}</strong>
        <span class="spark">{r.spark}</span>
        <span class="end">{r.priceText}</span>
        <span class="change ss-small" class:down={!r.up}>{r.changePct}</span>
      </div>
      <div class="item-head">
        <span class="ss-muted ss-small">{r.shares} held · {r.valueText}</span>
        <span class="end ss-row">
          <Button
            size="sm"
            onclick={() => buyShares(r.id, 1)}
            disabled={!r.canBuy1}>Buy 1</Button
          >
          <Button
            size="sm"
            onclick={() => buyShares(r.id, 10)}
            disabled={!r.canBuy10}>Buy 10</Button
          >
          <Button
            size="sm"
            onclick={() => sellAll(r.id)}
            disabled={!r.canSellAll}>Sell all</Button
          >
        </span>
      </div>
    </div>
  </li>
{/snippet}

<section>
  <h3 class="ss-panel-title">Stock market</h3>
  <ul class="ss-rows">
    {#each view.finance.stocks as r (r.id)}
      {@render instrument(r)}
    {/each}
  </ul>
</section>

<section>
  <h3 class="ss-panel-title">FX</h3>
  <ul class="ss-rows">
    {#each view.finance.fx as r (r.id)}
      {@render instrument(r)}
    {/each}
  </ul>
</section>
