import React from 'react'

const HeadingFive = ({children, className}) => {
  return (
    <h5 className={`text-[18px] leading-6 font-normal max-xl:text-[16px] ${className}`}>
        {children}
    </h5>
  )
}

export default HeadingFive