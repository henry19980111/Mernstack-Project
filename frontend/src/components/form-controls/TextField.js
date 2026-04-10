import React from "react";

const TextField = ({
  value,
  onChange,
  placeholder,
  type = 'text',
  error = false,
  errorMessage = '',
  iconSrc = '',  // Image source for the prefix icon
  className = '',  // className prop for custom styling
  ...props
}) => {
  return (
    <div className={"form-control " + className}>
      {iconSrc && (
        <div className='icon-container'>
          <span><img src={iconSrc} className="icon" alt="lock-icon" /></span> {iconSrc && <div className="divider"></div>}
        </div>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="form-control-input"
        {...props}
      />
    </div>
  );
};

export default TextField;