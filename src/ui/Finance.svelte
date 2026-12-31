<script lang="ts">
  import { Stat } from 'stylesheet/svelte'
  import { view } from '../store/game.svelte'
  import Accounts from './Accounts.svelte'
  import Bonds from './Bonds.svelte'
  import Markets from './Markets.svelte'
</script>

<Stat label="Net worth" value={view.finance.netWorthText} />
<Accounts />
<Bonds />
<Markets />
