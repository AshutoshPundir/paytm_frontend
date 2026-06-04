// import React from 'react'

const Appbar = ({username,userPrefix}) => {
  return (
    <div className='w-full h-14 flex justify-between shadow-sm p-4'>
      <div className='flex justify-center items-center'>
        <p >PayTM App</p>
      </div>

      <div className='flex justify-center items-center '>
        <h4>{username}</h4>
        <div className='w-10 h-10 rounded-4xl bg-gray-100 text-cyan-900 flex justify-center items-center m-2'>{userPrefix}</div>
      </div>
    </div>
  )
}

export default Appbar
