import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { LAMPORTS_PER_SOL, PublicKey, SystemProgram, Transaction } from '@solana/web3.js';
import React, { useState } from 'react'

const SendSol = () => {
    const [ address, setAddress ] = useState("");
    const [ amount, setAmount ] = useState("");
    const wallet = useWallet();
    const { connection } = useConnection();

    async function SEND() {   
      try {
        if(!wallet.publicKey) {
            alert("connect wallet first")
        } else {
            const transaction = new Transaction().add(
                SystemProgram.transfer({
                    fromPubkey: wallet.publicKey,
                    toPubkey: new PublicKey(address),
                    lamports: parseFloat(amount) * LAMPORTS_PER_SOL
                })
            )
            const signature = await wallet.sendTransaction(transaction, connection);
            await connection.confirmTransaction(signature, "confirmed");
        }
      }
      catch(error) {
        console.log(error);
        alert("transaction failed");
      }
    }
  return (
    <div>
        <div className='flex gap-5'>
        <input type="text" placeholder='enter address' onChange={(e) => setAddress(e.target.value)}/>
        <input type="text" placeholder='enter amount' onChange={(e) => setAmount(e.target.value)}/>
        </div>
        <button className='ml-37 mt-5 border-1 px-4 py-2 rounded-md' onClick={SEND}>SEND</button>
    </div>
  )
}

export default SendSol