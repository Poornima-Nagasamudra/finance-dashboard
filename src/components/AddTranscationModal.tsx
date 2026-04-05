import React, { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTransaction } from '../features/transactionSlice'

type Props = {
  close: () => void;
};


const AddTranscationModal = ({ close }: Props) => {
    const dispatch =  useDispatch()
    const [form, setForm] =useState({ amount:0, category:"", type:"expense"})

    const submit = () => {
        dispatch(
          addTransaction({
            id: Date.now(),
            date: new Date().toISOString(),
            amount: form.amount,
            category: form.category,
            type: form.type as "income" | "expense",
          }),
        );
        close()
    }

  return (
 <div className="modal d-block" tabIndex={-1}>
      <div className="modal-dialog">
        <div className="modal-content">
          <div className="modal-header">
            <h5>Add Transaction</h5>
            <button className="btn-close" onClick={close}></button>
          </div>     
           <div className='modal-body'>
        <input
          placeholder="Amount"
          onChange={(e) => setForm({ ...form, amount: Number(e.target.value) })}
          className="form-control mb-2"
        />
        <input
          placeholder="Category"
          onChange={(e) => setForm({ ...form, category: e.target.value })}
          className="form-control mb-2"
        />

        <select
          onChange={(e) => setForm({ ...form, type: e.target.value as any })}
          className='form-select'
        >
          <option value="expense">Expense</option>
          <option value="income">Income</option>
        </select>

        <div className="modal-footer">
            <button className="btn btn-secondary" onClick={close}>
              Close
            </button>
            <button className="btn btn-primary" onClick={submit}>
              Add
            </button>
          </div>
      </div>
      </div>
      </div>
    </div>
  );
}

export default AddTranscationModal