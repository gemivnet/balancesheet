<script lang="ts">
  import { Button, Confirm, Field, Segmented, notify } from 'stylesheet/svelte'
  import {
    view,
    downloadSave,
    importSave,
    resetGame,
    setTheme,
    rerollMap,
    setSeed,
  } from '../store/game.svelte'

  let fileInput: HTMLInputElement
  let seedInput = $state<number | null>(view.citySeed) // null while the field is empty
  function applySeed() {
    if (seedInput !== null) setSeed(seedInput)
    seedInput = view.citySeed
  }
  function randomSeed() {
    rerollMap()
    seedInput = view.citySeed
  }

  async function onFile(e: Event) {
    const input = e.target as HTMLInputElement
    const file = input.files?.[0]
    if (!file) return
    const text = await file.text()
    if (!importSave(text)) {
      notify('That does not look like a valid ASCII Tycoon save.', {
        tone: 'bad',
      })
    }
    input.value = ''
  }
</script>

<section class="ss-stack">
  <h3 class="ss-panel-title">Save</h3>
  <div class="ss-row">
    <Button onclick={downloadSave}>Export save</Button>
    <Button onclick={() => fileInput.click()}>Import save</Button>
    <input
      bind:this={fileInput}
      type="file"
      accept=".json,application/json"
      onchange={onFile}
      hidden
    />
    <Confirm
      question="Erase your game and start over? This cannot be undone."
      action="Erase game"
      onConfirm={resetGame}
    >
      Reset game
    </Confirm>
  </div>
  <p class="ss-hint">
    ASCII Tycoon saves to this browser. Export a save to back it up or move it.
  </p>
</section>

{#if view.themes.some((t) => t.unlocked && t.id !== 'mono')}
  <section class="ss-stack">
    <h3 class="ss-panel-title">Theme</h3>
    <div>
      <Segmented
        label="Theme"
        options={view.themes
          .filter((t) => t.unlocked)
          .map((t) => ({ value: t.id, label: t.label }))}
        value={view.theme}
        onChange={setTheme}
      />
    </div>
  </section>
{/if}

<details class="seed">
  <summary class="ss-panel-title">Map seed</summary>
  <div class="ss-row">
    <input
      class="ss-input seed-input"
      type="number"
      bind:value={seedInput}
      aria-label="Map seed"
    />
    <Button onclick={applySeed}>Apply</Button>
    <Button onclick={randomSeed}>Random</Button>
  </div>
  <p class="ss-hint">
    Current seed: <strong>{view.citySeed}</strong>. The same seed always grows
    the same map look (rivers, districts, building shapes) — paste in a seed to
    copy a city. (Cosmetic only.)
  </p>
</details>
