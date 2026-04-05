import React from 'react'
import { useSelector } from 'react-redux'
import type { RootState } from '../app/store'

const Insights = () => {
    const {list} = useSelector((state: RootState) => state.transactions)

    const highest = list.reduce((max, t) => {
      return t.amount > max.amount ? t : max
    })

  return (
    <div className="card shadow-sm border-0 mt-4">
      <div className="card-body">
        <h2 className="fw-bold mb-2">Insights</h2>
        <p className="text-muted">Highest Transcations : {highest.amount} </p>
      </div>
    </div>
  );
}

export default Insights