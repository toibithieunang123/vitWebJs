<script>
    import { Table, Alert } from "@sveltestrap/sveltestrap";
    import { onMount } from "svelte";
  
    let trades = [], loading = true, error = null;
    let alertMessage = "", alertType = "success", showAlert = false;
  
    const fetchTrades = async () => {
      loading = true; error = null;
      try {
        const res = await fetch("/api/econ/market");
        if (!res.ok) throw new Error("Failed to fetch trades");
        const data = await res.json();
        trades = data.result.map(t => ({ ...t, buyAmount: 1 }));
      } catch (err) { error = err.message; }
      finally { loading = false; }
    };
  
    const showBootstrapAlert = (msg, type = "success") => {
      alertMessage = msg; alertType = type; showAlert = true;
      setTimeout(() => (showAlert = false), 3000);
    };
  
    const buyTrade = async (trade) => {
      const amount = Number(trade.buyAmount);
      if (!amount || amount <= 0) return showBootstrapAlert("Enter a valid amount", "warning");
      if (amount > trade.quantity) return showBootstrapAlert("Amount exceeds stock", "warning");
  
      try {
        const res = await fetch("/api/econ/market", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ command: "buy", args: { trade_id: trade.id, item_id: trade.item_id, buy_amount: amount } })
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Purchase failed");
        showBootstrapAlert("Trade successful", "success");
        await fetchTrades();
      } catch (err) { showBootstrapAlert(err.message, "danger"); }
    };
  
    onMount(fetchTrades);
  </script>
  
  <h1>Market</h1>
  
  {#if showAlert}
    <Alert color={alertType} fade>{alertMessage}</Alert>
  {/if}
  
  <Table striped bordered hover>
    <thead>
      <tr>
        <th>Trade ID</th>
        <th>Offerer</th>
        <th>Item Name</th>
        <th>Price per Item</th>
        <th>Quantity in Stock</th>
        <th>Date Offered</th>
        <th>Amount</th>
        <th>Buy</th>
      </tr>
    </thead>
    <tbody>
      {#if loading}
        <tr><td colspan="8" class="text-center">Loading...</td></tr>
      {:else if error}
        <tr><td colspan="8" class="text-center text-danger">{error}</td></tr>
      {:else if trades.length === 0}
        <tr><td colspan="8" class="text-center">No trades available</td></tr>
      {:else}
        {#each trades as trade}
          <tr>
            <th scope="row">{trade.id}</th>
            <td>{trade.offerer_username ?? trade.offerer_id}</td>
            <td>{trade.name}</td>
            <td>{trade.price}</td>
            <td>{trade.quantity}</td>
            <td>{new Date(trade.created_at).toLocaleString()}</td>
            <td>
              <input type="number" min="1" max={trade.quantity} bind:value={trade.buyAmount} class="form-control"/>
            </td>
            <td>
              <button class="btn btn-primary btn-sm" on:click={() => buyTrade(trade)}>Buy</button>
            </td>
          </tr>
        {/each}
      {/if}
    </tbody>
  </Table>
  