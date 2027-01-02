<script lang="ts">
  import { Button, Tag } from 'stylesheet/svelte'
  import { view, buildFacility, buildFacilityMax } from '../store/game.svelte'
  import UpgradeList from './UpgradeList.svelte'
</script>

<section>
  <h3 class="ss-panel-title">Factories</h3>
  <ul class="ss-rows">
    {#each view.industry.facilities as f (f.id)}
      <li class:locked={!f.unlocked}>
        <div class="item">
          <div class="item-head">
            <Tag>{f.glyph}</Tag>
            <strong>{f.name}</strong>
            <span class="ss-muted">x{f.ownedText}</span>
            <span class="end ss-muted ss-small">{f.recipe}</span>
          </div>
          {#if f.unlocked}
            <div class="ss-row">
              <Button
                size="sm"
                onclick={() => buildFacility(f.id)}
                disabled={!f.canBuy}
              >
                Build 1 · {f.costText}
              </Button>
              <Button
                size="sm"
                onclick={() => buildFacilityMax(f.id)}
                disabled={!f.canBuyMax}
              >
                {f.canBuyMax
                  ? `Build ${f.maxCount} · ${f.costMaxText}`
                  : 'Build max'}
              </Button>
            </div>
          {:else}
            <span class="ss-hint">{f.unlockText}</span>
          {/if}
        </div>
      </li>
    {/each}
  </ul>
</section>

{#if view.industry.machines.length > 0}
  <section>
    <h3 class="ss-panel-title">Machines</h3>
    <UpgradeList upgrades={view.industry.machines} />
  </section>
{/if}
