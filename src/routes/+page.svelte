<script lang="ts">
	import { openWalletConnectModal } from '$lib';
</script>

<div class="py-8 text-center">
	<button
		class="border bg-gray-200 px-5 py-1 hover:bg-gray-300 active:bg-gray-200"
		onclick={() => openWalletConnectModal()}>Connect Wallet</button
	>
</div>
