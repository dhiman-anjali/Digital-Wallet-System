import { useState } from "react";
import { useWallet } from "../hooks/use-wallet";
import { Input } from "../components/input";
import { Button } from "../components/button";
import { walletConstants } from "../constants/wallet-constants";

export default function WalletPage() {
  const { addMoney, transferMoney, loading, error } = useWallet();
  const [form, setForm] = useState({});

  return (
    <div style={{ maxWidth: 400, margin: "auto" }}>
      <h2>{walletConstants.addMoney}</h2>
      <Input placeholder="User ID" onChange={e => setForm({ ...form, userId: e.target.value })} />
      <Input type="number" placeholder="Amount" onChange={e => setForm({ ...form, amount: +e.target.value })} />
      <Button disabled={loading} onClick={() => addMoney(form)}>
        {walletConstants.addMoney}
      </Button>

      <hr />

      <h2>{walletConstants.transferMoney}</h2>
      <Input placeholder="From User" onChange={e => setForm({ ...form, fromUser: e.target.value })} />
      <Input placeholder="To User" onChange={e => setForm({ ...form, toUser: e.target.value })} />
      <Input type="number" placeholder="Amount" onChange={e => setForm({ ...form, amount: +e.target.value })} />
      <Button disabled={loading} onClick={() => transferMoney(form)}>
        {walletConstants.transferMoney}
      </Button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}
