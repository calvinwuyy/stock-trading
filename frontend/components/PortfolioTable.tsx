import React from 'react'

type Row = {
  symbol: string
  shares: number
  avgPrice: number
}

type Props = { rows?: Row[] }

export default function PortfolioTable({ rows = [] }: Props) {
  return (
    <table>
      <thead>
        <tr>
          <th>Symbol</th>
          <th>Shares</th>
          <th>Avg. Price</th>
        </tr>
      </thead>
      <tbody>
        {rows.length === 0 ? (
          <tr>
            <td colSpan={3}>No data</td>
          </tr>
        ) : (
          rows.map((r) => (
            <tr key={r.symbol}>
              <td>{r.symbol}</td>
              <td>{r.shares}</td>
              <td>${r.avgPrice.toFixed(2)}</td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  )
}
