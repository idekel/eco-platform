
export const getAddress = async (): Promise<string> => {
    if (!window.ethereum) {
        throw new Error("Wallet might not be installed!");
    }
    const accounts = await window.ethereum.request({method: 'eth_requestAccounts'});
    return accounts[0];
};


export const signMessage = async (msg: string) => {
    if (!window.ethereum) {
        throw new Error("Wallet might not be installed!");
    }

    const accounts = await window.ethereum.request({method: 'eth_requestAccounts'});
    const account = accounts[0];

    const hexMsg = `0x${Buffer.from(msg, 'utf8').toString('hex')}`;

    return window.ethereum.request({
        method: 'personal_sign',
        params: [hexMsg, account],
    });
}