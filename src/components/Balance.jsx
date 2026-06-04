
// import React from 'react'

const Balance = ({value}) => {

  return (
    <div className='w-full flex p-4'>
      <p className="text-blue-500 font-bold"><span className="font-bold pr-1 text-black ">Your balance: ₹</span >{value}</p>
    </div>
  )
}

export default Balance
