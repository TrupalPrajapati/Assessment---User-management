import React from "react";

const InputField = ({
    id,
    name,
    value,
    onChange,
    onBlur,
    type = "text",
    label,
    placeholderText,
    postfixText,
    postfixIcon,
    onPostfixIconClick,
    fontWeight,
    paddingY,
    paddingX,
    paddingright,
    isImportant,
    error,
    touched,
    showCountryCode,
    countryCode,
}) => {
    return (
        <div>
            <div className=" w-full flex flex-col gap-1.5">

                <label
                    htmlFor={id}
                    className="text-sm leading-6 font-light flex items-center gap-1"
                >
                    {label}
                    {isImportant && <span className="text-red-500">*</span>}
                </label>

                <div className="relative w-full">
                    <input
                        id={id}
                        type={type}
                        name={name}
                        value={value || ""}
                        onChange={onChange}
                        onBlur={onBlur}
                        placeholder={placeholderText}
                        className={`w-full focus:outline-none focus:border-[#F59635] ${fontWeight || "font-light"} text-black text-base leading-[22px] border border-gray200 rounded-md placeholder:text-gray300 py-2.5 px-4 max-sm:py-2.5 max-lg:px-3 ${paddingright || ""} ${showCountryCode ? "pl-[47px]" : ""
                            }`}
                    />

                    {showCountryCode && (
                        <span className="absolute left-0 top-1/2 -translate-y-1/2 text-black text-sm border-r border-gray200 pl-4 pr-2">
                            {countryCode}
                        </span>
                    )}

                    {(postfixText || postfixIcon) && (
                        <span className="absolute right-3 top-2.5 text-lightgray text-sm z-0">
                            {postfixText || (
                                <i
                                    className={`${postfixIcon} cursor-pointer`}
                                    onClick={onPostfixIconClick}
                                ></i>
                            )}
                        </span>
                    )}

                </div>

            </div>
            {touched && error && (
                <p className="text-red-500 text-sm mt-0.5">{error}</p>
            )}

        </div>
    );
};

export default InputField;
