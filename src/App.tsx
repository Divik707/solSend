import { useMemo } from "react";
import "./index.css";
import { ConnectionProvider, WalletProvider } from "@solana/wallet-adapter-react";
import { PhantomWalletAdapter, SolflareWalletAdapter } from "@solana/wallet-adapter-wallets";
import { WalletConnectButton, WalletDisconnectButton, WalletModalProvider, WalletMultiButton } from "@solana/wallet-adapter-react-ui";
import "@solana/wallet-adapter-react-ui/styles.css";   
import SendSol from "./SendSol";

export function App() {

  const wallets = useMemo(() => [new PhantomWalletAdapter(), new SolflareWalletAdapter()], [])
  return (
   <ConnectionProvider endpoint="https://api.devnet.solana.com">
    <WalletProvider wallets={wallets} autoConnect>
      <WalletModalProvider>
        <div className="flex gap-10">
        <WalletMultiButton />
        <WalletDisconnectButton />
        </div>
        <div className="pt-5">
          <SendSol />
        </div>
      </WalletModalProvider>
    </WalletProvider>
   </ConnectionProvider>
  );
}

export default App;
