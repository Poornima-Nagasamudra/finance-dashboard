import React, { useState } from 'react'
import RoleSwitcher from '../components/RoleSwitcher'
import SummaryCard from '../components/SummaryCard'
import { useSelector } from 'react-redux'
import type { RootState } from '../app/store'
import TransactionList from '../components/TransactionList'
import Insights from '../components/Insights'
import AddTranscationModal from '../components/AddTranscationModal'

const Dashboard = () => {
    const[open, setOpen] = useState(false)

    const {list} = useSelector((state: RootState) => state.transactions)

    const role = useSelector((state: RootState) => state.user.role)

    const income = list.filter((t) => t.type === "income").reduce((a, b) => a+b.amount, 0)

    const expense = list.filter((t) => t.type === "expense").reduce((a, b) => a+b.amount, 0)

  return (
    <div className="container-fluid px-4  py-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-blue-800 dark:text-white">
          Finance Dashbaord
        </h1>
        {/* <div > */}
        <RoleSwitcher />
        {/* </div> */}
      </div>

      <div className="row g-4 mt-3">
        <div className="col-md-4">
          <SummaryCard title="Balance" value={income - expense} />
        </div>
        <div className="col-md-4">
          <SummaryCard title="Income" value={income} />
        </div>
        <div className="col-md-4">
          <SummaryCard title="Expenses" value={expense} />
        </div>
      </div>

      {role === "admin" && (
        <div className="mt-4">
          <button onClick={() => setOpen(true)} className="btn btn-primary">
            + Add Transcation
          </button>
        </div>
      )}

      {open && <AddTranscationModal close={() => setOpen(false)} />}

      <TransactionList />

      <Insights />
    </div>
  );
}

export default Dashboard