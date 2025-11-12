import React from "react";

const Paragraph = ({ children, variant, className = "" }) => {

  const styles = {
    p_one: "text-sm leading-[21px]",   
    p_two:"text-xs leading-[15px]",
    p_three:"text-[10px] leading-[13px]"
  };

  return (
    <p className={`${styles[variant]} ${className}`}>
      {children}
    </p>
  );
};

export default Paragraph;
