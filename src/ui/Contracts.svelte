<script lang="ts">
  import { Button, IconButton, Tag } from 'stylesheet/svelte'
  import {
    view,
    acceptContract,
    deliverContract,
    declineContract,
  } from '../store/game.svelte'

  const sentence = (s: string) => s.charAt(0) + s.slice(1).toLowerCase()
</script>

<section>
  <h3 class="ss-panel-title">Available</h3>
  {#if view.industry.offers.length === 0}
    <p class="ss-muted">New orders arrive regularly…</p>
  {:else}
    <ul class="ss-rows">
      {#each view.industry.offers as c (c.id)}
        <li>
          <span class="grow">
            <Tag>{sentence(c.typeText)}</Tag>
            {c.demandText}<span class="sub">{c.timeText}</span>
          </span>
          <span class="fig">{c.rewardText}</span>
          <span class="ss-row">
            <Button
              size="sm"
              onclick={() => acceptContract(c.id)}
              disabled={!c.canAccept}
            >
              Accept
            </Button>
            <IconButton
              icon="close"
              label="Decline"
              variant="ghost"
              size="sm"
              onclick={() => declineContract(c.id)}
            />
          </span>
        </li>
      {/each}
    </ul>
  {/if}
</section>

<section>
  <h3 class="ss-panel-title">Active</h3>
  {#if view.industry.active.length === 0}
    <p class="ss-muted">No active jobs. Accept one to start.</p>
  {:else}
    <ul class="ss-rows">
      {#each view.industry.active as c (c.id)}
        <li>
          <span class="grow">
            <Tag>{sentence(c.typeText)}</Tag>
            {c.demandText}<span class="sub">{c.remainingText} left</span>
          </span>
          <span class="fig">{c.rewardText}</span>
          <Button
            size="sm"
            variant={c.canDeliver ? 'primary' : 'quiet'}
            onclick={() => deliverContract(c.id)}
            disabled={!c.canDeliver}
          >
            Deliver
          </Button>
        </li>
      {/each}
    </ul>
  {/if}
</section>
