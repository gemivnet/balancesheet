<script lang="ts">
  import { Button } from 'stylesheet/svelte'
  import {
    view,
    depositHalf,
    depositMax,
    withdrawMax,
    borrowMax,
    repayMax,
  } from '../store/game.svelte'
</script>

<section>
  <h3 class="ss-panel-title">Accounts</h3>
  <ul class="ss-rows">
    <li>
      <div class="item">
        <div class="item-head">
          <strong>Savings</strong>
          <span class="ss-muted ss-small">earns {view.finance.aprText}</span>
          <strong class="end">{view.finance.savingsText}</strong>
        </div>
        <div class="ss-row">
          <Button
            size="sm"
            onclick={depositHalf}
            disabled={!view.finance.canDeposit}
          >
            Deposit ½
          </Button>
          <Button
            size="sm"
            onclick={depositMax}
            disabled={!view.finance.canDeposit}
          >
            Deposit max
          </Button>
          <Button
            size="sm"
            onclick={withdrawMax}
            disabled={!view.finance.canWithdraw}
          >
            Withdraw all
          </Button>
        </div>
      </div>
    </li>
    <li>
      <div class="item">
        <div class="item-head">
          <strong>Loan / Credit</strong>
          <span class="ss-muted ss-small">
            interest {view.finance.loanAprText} · available {view.finance
              .creditAvailText}
          </span>
          <strong class="end">{view.finance.debtText}</strong>
        </div>
        <div class="ss-row">
          <Button
            size="sm"
            onclick={borrowMax}
            disabled={!view.finance.canBorrow}
          >
            Borrow max
          </Button>
          <Button size="sm" onclick={repayMax} disabled={!view.finance.canRepay}
            >Repay max</Button
          >
        </div>
      </div>
    </li>
  </ul>
  <p class="ss-hint">
    Park spare cash in savings, or borrow against your assets to expand faster —
    just mind the interest. A year in this city passes in {view.finance
      .yearText}.
  </p>
</section>
