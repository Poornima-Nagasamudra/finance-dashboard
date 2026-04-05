import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import type { RootState } from '../app/store'
import { setFilter } from '../features/transactionSlice'

const TransactionList = () => {
  const dispatch = useDispatch()

  const {list, filter} = useSelector((state: RootState ) => state.transactions)

  const filteredValue = list.filter((l) => {
    return l.category.toLowerCase().includes(filter.toLowerCase())
  })

  return (
    <div className="mt-4">
      <input
        type="text"
        placeholder="Search a ctegory..."
        className="form-control mt-4 shadow-sm"
        onChange={(e) => dispatch(setFilter(e.target.value))}
      />

      <table className="table table-hover mt-3 shadow-sm">
        <thead className="table-dark">
          <tr>
            <th>Date</th>
            <th>Category</th>
            <th>Type</th>
            <th >Amount</th>
          </tr>
        </thead>
        <tbody>
          {filteredValue.map((data) => {
            return (
              <tr key={data.id}>
                <td> {data.date} </td>
                <td> {data.category} </td>
                <td>
                  <span
                    className={
                      data.type === "income"
                        ? "badge bg-success"
                        : "badge bg-danger"
                    }
                  >
                    {data.type}
                  </span>
                </td>
                <td> {data.amount} </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default TransactionList