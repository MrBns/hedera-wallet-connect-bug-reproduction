// place files you want to import through the `$lib` alias in this folder.
import { LedgerId } from '@hashgraph/sdk';

import {
	DAppConnector,
	HederaChainId,
	HederaJsonRpcMethod,
	HederaSessionEvent
} from '@hashgraph/hedera-wallet-connect';

const metadata = {
	name: 'Fugitives Club',
	description: 'An Exclusive Nft community and gamified DApp',
	icons: ['https://fugitivesclub.com/images/test.gif?imwidth=96'],
	url: 'https://fugitives.club/'
};

const dappConnector = new DAppConnector(
	metadata,
	LedgerId.MAINNET,
	'6d421347d4d08b14a93eeceae18c28b7',
	Object.values(HederaJsonRpcMethod),
	[HederaSessionEvent.AccountsChanged, HederaSessionEvent.ChainChanged],
	[HederaChainId.Mainnet]
);

/**
 * ### Hedera Wallet Connect - Initialization
 */
export async function initHederaWC() {
	try {
		await dappConnector.init().then(() => {
			const signer = dappConnector.signers[0];
			if (signer) {
				const accountId = signer.getAccountId();
				const balance = signer.getAccountBalance();

				console.log({ accountId, balance });
			}
		});
	} catch (e) {
		console.log(e);
	}
}

export default function getHederaWC() {
	return dappConnector;
}

export function getSigner() {
	const signer = dappConnector.signers[0];
	if (!signer) throw Error('failed to get signer. make sure wallet is connected');
	return signer;
}

export async function connectWalletByExtensionId(id: string) {
	try {
		const dc = getHederaWC();

		const isWalletInstalled = dc.extensions.find((w) => w.id === id);
		if (isWalletInstalled) {
			await dc.connectExtension(isWalletInstalled.id).then(() => {
				const signer = dc.signers[0];
				if (signer) {
					const accountId = signer.getAccountId();

					console.log(accountId);
				} else {
					throw new Error('not signer found when connecting with wallet connect modal');
				}
			});
		} else {
			throw new Error('requested wallet is not installed.');
		}
	} catch (e) {
		console.log(e);
	}
}

export async function openWalletConnectModal() {
	try {
		const dc = getHederaWC();

		await dc.openModal(undefined, true).then(() => {
			const signer = dc.signers[0];
			if (signer) {
				const accountId = signer.getAccountId();

				console.log(accountId);
			} else {
				throw new Error('not signer found when connecting with wallet connect modal');
			}
		});
	} catch (e) {
		console.log(e);
	}
}

export async function disconnectWallet() {
	try {
		const dc = getHederaWC();
		dc.disconnectAll();
	} catch (e) {
		console.error(e);
	}
}
