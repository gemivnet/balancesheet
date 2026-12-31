<script lang="ts">
  import { Button, Tag } from 'stylesheet/svelte'
  import { buyUpgrade, type UpgradeRow } from '../store/game.svelte'

  let { upgrades }: { upgrades: UpgradeRow[] } = $props()
</script>

<ul class="ss-rows">
  {#each upgrades as u (u.id)}
    <li>
      <span class="grow"
        ><strong>{u.name}</strong>{#if u.kind === 'ui'}{' '}<Tag>Look</Tag>{/if}<span class="sub">{u.desc}</span></span
      >
      <Button
        size="sm"
        aria-label="Buy {u.name} for {u.cost}"
        onclick={() => buyUpgrade(u.id)}
        disabled={!u.canBuy}
      >
        Buy · {u.cost}
      </Button>
    </li>
  {/each}
</ul>
