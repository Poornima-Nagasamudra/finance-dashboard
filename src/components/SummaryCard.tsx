import React from 'react'

type Props = {
    title : string;
    value: number;
}

const SummaryCard = ({title, value} : Props) => {
  return (
    <div className="col-md-4">
      <div className="summary-card card">
        <div className="card-body">
          <h6 className="summary-title">{title}</h6>
          <h3 className="summary-value">₹{value}</h3>
        </div>
      </div>
    </div>
  );
}

export default SummaryCard