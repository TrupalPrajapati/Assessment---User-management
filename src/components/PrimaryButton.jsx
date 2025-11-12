import React from 'react'

const PrimaryButton = ({ btnText, onClick, type, py, text, leading, className }) => {
  return (
    <button onClick={onClick}
    type={type}
      className={`${text || 'text-base'} ${leading || 'leading-6'} max-sm:text-sm common-btn text-white w-full text-center font-medium bg-[#F59635] hover:bg-[#333D4C] ${py ||"py-2.5"} max-lg:py-[11px] max-xs:px-2 max-xs:py-1.5 max-sm:py-2 max-xs:font-normal max-xs:text-sm max-md:px-4 rounded-md align-middle box-border inline-flex items-center justify-center transition-all duration-500 hover:shadow-lg hover:bg-darkblue cursor-pointer ${className}`}
    >
      {btnText}
    </button>
  );
};

export default PrimaryButton;

