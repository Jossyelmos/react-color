import React, {useState} from 'react'

const Interval = () => {
    const [plan, setPlan] = useState(0);

    const addPoint = () => {
        setPlan(plan + 1);
    }

    const reducePoint = () => {
        setPlan(plan - 1);
    }

    const onChange = e => setPlan(e.target.value);

  return (
    <div>
        <p>{plan}</p>
        <button onClick={addPoint} onChange={onChange}>+</button>
        <button onClick={reducePoint} onChange={onChange}>-</button>
    </div>
  )
}

export default Interval