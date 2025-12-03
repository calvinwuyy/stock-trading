import React, { useState } from 'react'

type Props = {
  onSubmit?: (payload: { symbol: string; side: 'BUY' | 'SELL'; shares: number }) => void
}

export default function BuySellForm({ onSubmit }: Props) {
  const [symbol, setSymbol] = useState('')
  const [side, setSide] = useState<'BUY' | 'SELL'>('BUY')
  const [shares, setShares] = useState<number>(0)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSubmit?.({ symbol, side, shares })
  }

  return (
    <form onSubmit={handleSubmit}>
      <input placeholder="Symbol" value={symbol} onChange={(e) => setSymbol(e.target.value)} />
      <select value={side} onChange={(e) => setSide(e.target.value as 'BUY' | 'SELL')}>
        <option value="BUY">Buy</option>
        <option value="SELL">Sell</option>
      </select>
      <input
        type="number"
        placeholder="Shares"
        value={shares}
        onChange={(e) => setShares(Number(e.target.value))}
      />
      <button type="submit">Submit</button>
    </form>
  )
}
