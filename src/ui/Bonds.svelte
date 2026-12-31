<script lang="ts">
  import { Button, RowList } from 'stylesheet/svelte'
  import { view, buyBond } from '../store/game.svelte'
</script>

<section>
  <h3 class="ss-panel-title">Bonds</h3>
  <ul class="ss-rows">
    {#each view.finance.products as p (p.id)}
      <li>
        <span class="grow">
          {p.name}<span class="sub"
            >{p.principalText} · matures in {p.termText}</span
          >
        </span>
        <span class="fig">{p.yieldText}</span>
        <Button size="sm" onclick={() => buyBond(p.id)} disabled={!p.canBuy}
          >Buy</Button
        >
      </li>
    {/each}
  </ul>

  {#if view.finance.bonds.length > 0}
    <h3 class="ss-panel-title">Held</h3>
    <RowList
      rows={view.finance.bonds.map((b) => ({
        id: b.id,
        label: b.name,
        sub: b.remainingText,
        value: b.payoutText,
      }))}
    />
  {/if}

  <p class="ss-hint">
    Lock cash for a fixed term to collect principal + a guaranteed return at
    maturity.
  </p>
</section>
