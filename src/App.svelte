<script lang="ts">
  import { onMount } from 'svelte'
  import { EmptyState, Notes } from 'stylesheet/svelte'
  import { view, uiState, startGame, stopGame } from './store/game.svelte'
  import { THEMES } from './theme/themes'
  import GameHud from './ui/GameHud.svelte'
  import CityView from './ui/CityView.svelte'
  import FloatingWindow from './ui/FloatingWindow.svelte'
  import Operations from './ui/Operations.svelte'
  import Shop from './ui/Shop.svelte'
  import Contracts from './ui/Contracts.svelte'
  import RealEstate from './ui/RealEstate.svelte'
  import ResourcesBar from './ui/ResourcesBar.svelte'
  import Production from './ui/Production.svelte'
  import Finance from './ui/Finance.svelte'
  import Settings from './ui/Settings.svelte'
  import OfflineModal from './ui/OfflineModal.svelte'

  const TITLES: Record<string, string> = {
    ops: 'Operations',
    hq: 'Headquarters: upgrades',
    jobs: 'Town Hall: jobs',
    realestate: 'Real estate',
    factory: 'Factory',
    bank: 'Bank',
    settings: 'Settings',
  }

  // The look sits on <html>, so the page, dialogs and notes all take it.
  $effect(() => {
    const root = document.documentElement
    root.dataset.look = view.theme
    root.dataset.theme = THEMES[view.theme].dark ? 'dark' : 'light'
  })

  // Raising a window changes its z-index only. Moving it in the page would drop the click that
  // raised it and scroll it back to the top, so the page keeps one fixed order.
  const openIds = $derived([...uiState.windows].sort())

  onMount(() => {
    startGame()
    return () => stopGame()
  })
</script>

<div class="app">
  <div class="city-bg">
    <CityView />
  </div>

  <GameHud />

  {#each openIds as id (id)}
    <FloatingWindow
      {id}
      title={TITLES[id] ?? id}
      z={uiState.windows.indexOf(id)}
    >
      {#if id === 'ops'}
        <Operations />
      {:else if id === 'hq'}
        <Shop />
      {:else if id === 'jobs'}
        <Contracts />
      {:else if id === 'realestate'}
        <RealEstate />
      {:else if id === 'factory'}
        <ResourcesBar />
        <Production />
      {:else if id === 'bank'}
        {#if view.finance.unlocked}
          <Finance />
        {:else}
          <EmptyState>
            The bank opens once you've earned <strong>$2,000</strong> in total. Keep
            building!
          </EmptyState>
        {/if}
      {:else if id === 'settings'}
        <Settings />
      {/if}
    </FloatingWindow>
  {/each}

  {#if view.offline}
    <OfflineModal />
  {/if}

  <Notes />
</div>
