import React from 'react'

type Props = {
  symbol?: string
  name?: string
  price?: number
}

export default function StockCard({ symbol = 'TICK', name = 'Placeholder Co.', price = 0 }: Props) {
  return (
    <div style={{ border: '1px solid #ddd', padding: 16, borderRadius: 8 }}>
      <h3 style={{ margin: 0 }}>{symbol}</h3>
      <p style={{ margin: '8px 0' }}>{name}</p>
      <strong>${price.toFixed(2)}</strong>
    </div>
  )
}
