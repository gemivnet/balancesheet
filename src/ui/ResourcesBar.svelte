<script lang="ts">
  import { Button } from 'stylesheet/svelte'
  import { view, sellResource } from '../store/game.svelte'
</script>

<section>
  <h3 class="ss-panel-title">Resources</h3>
  <ul class="ss-rows">
    {#each view.industry.resources as r (r.id)}
      <li>
        <span class="grow"
          >{r.glyph} {r.name}<span class="sub">{r.rateText}</span></span
        >
        <span class="fig">{r.amountText}</span>
        <Button
          size="sm"
          onclick={() => sellResource(r.id)}
          disabled={!r.canSell}
          title="Sell your whole stock at {r.sellValueText} each"
        >
          Sell @ {r.sellValueText}
        </Button>
      </li>
    {/each}
  </ul>
</section>
