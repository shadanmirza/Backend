import React from 'react'

const FormGroup = ({label, placeholder, className=" ", value, onChange }) => {
  return (
    <div className={className}>
        <label htmlFor={label}>{label}</label>
        <input
          value={value}
          onChange={onChange}
          className={`border-2 w-70 rounded-md p-1 `}
          type="text" 
          id={label} 
          name={label} 
          placeholder={placeholder}
        />
    </div>
  )
}

export default FormGroup