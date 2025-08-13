import React from 'react'

function prayer({title,time}) {
  return (
    <div className='flex justify-between items-center bg-background_prayer rounded p-4 mt-3 mb-3'>
      <h2>
        {title}
      </h2>
      <h2>
        {time}
      </h2>
    </div>
  )
}

export default prayer
