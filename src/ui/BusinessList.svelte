<script lang="ts">
  import { Button, Progress, Tag } from 'stylesheet/svelte'
  import {
    view,
    buyOne,
    buyMax,
    hire,
    setActive,
    startBusiness,
  } from '../store/game.svelte'
</script>

<section>
  <h3 class="ss-panel-title">Businesses</h3>
  <ul class="ss-rows">
    {#each view.businesses as b (b.id)}
      <li>
        <div class="item">
          <div class="item-head">
            <Tag>{b.glyph}</Tag>
            <strong>{b.name}</strong>
            <span class="ss-muted">x{b.ownedText}</span>
            {#if b.unlocked}
              <span class="end">{b.incomeText}</span>
              {#if b.managed}<Tag>Auto</Tag>{/if}
              {#if b.active}
                <Tag tone="info">Working</Tag>
              {:else}
                <Button
                  size="sm"
                  variant="ghost"
                  onclick={() => setActive(b.id)}>Work here</Button
                >
              {/if}
            {/if}
          </div>

          {#if b.unlocked}
            <Progress
              label="{b.name} progress"
              value={Math.round(b.progress * 100)}
              max={100}
            />
            <div class="ss-row">
              <Button
                size="sm"
                onclick={() => buyOne(b.id)}
                disabled={!b.canBuy1}
              >
                Buy 1 · {b.cost1}
              </Button>
              <Button
                size="sm"
                onclick={() => buyMax(b.id)}
                disabled={!b.canBuyMax}
              >
                {b.canBuyMax ? `Buy ${b.maxCount} · ${b.costMax}` : 'Buy max'}
              </Button>
              {#if !b.managed}
                <Button
                  size="sm"
                  onclick={() => hire(b.id)}
                  disabled={!b.canHire}
                >
                  Hire manager · {b.managerCost}
                </Button>
              {/if}
            </div>
          {:else}
            <div class="item-head">
              <span class="ss-hint">{b.blurb}</span>
              <span class="end">
                <Button
                  size="sm"
                  onclick={() => startBusiness(b.id)}
                  disabled={!b.canStart}
                >
                  Start · {b.startCost}
                </Button>
              </span>
            </div>
          {/if}
        </div>
      </li>
    {/each}
  </ul>
</section>
