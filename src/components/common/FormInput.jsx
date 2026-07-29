import React from 'react';

const FormInput = ({
  label,
  name,
  type = 'text',
  value,
  onChange,
  placeholder = '',
  error = '',
  icon: Icon,
  required = false,
  rows,
  options, // For select fields
  helperText = '',
  className = '',
  ...props
}) => {
  const isSelect = type === 'select';
  const isTextarea = type === 'textarea';

  return (
    <div className={`w-full space-y-1.5 ${className}`}>
      {label && (
        <label htmlFor={name} className="block text-sm font-semibold text-slate-700 dark:text-slate-200">
          {label} {required && <span className="text-rose-500">*</span>}
        </label>
      )}

      <div className="relative rounded-xl shadow-sm">
        {Icon && !isTextarea && (
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Icon className="w-5 h-5" />
          </div>
        )}

        {isSelect ? (
          <select
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            className={`w-full ${
              Icon ? 'pl-10' : 'pl-4'
            } pr-10 py-2.5 text-sm bg-white dark:bg-slate-900 border rounded-xl focus:outline-none focus:ring-2 transition-all appearance-none text-slate-900 dark:text-slate-100 ${
              error
                ? 'border-rose-500 focus:ring-rose-500'
                : 'border-slate-200 dark:border-slate-800 focus:ring-indigo-500 dark:focus:ring-indigo-400'
            }`}
            {...props}
          >
            {options?.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        ) : isTextarea ? (
          <textarea
            id={name}
            name={name}
            rows={rows || 4}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={`w-full px-4 py-2.5 text-sm bg-white dark:bg-slate-900 border rounded-xl focus:outline-none focus:ring-2 transition-all text-slate-900 dark:text-slate-100 placeholder-slate-400 ${
              error
                ? 'border-rose-500 focus:ring-rose-500'
                : 'border-slate-200 dark:border-slate-800 focus:ring-indigo-500 dark:focus:ring-indigo-400'
            }`}
            {...props}
          />
        ) : (
          <input
            id={name}
            name={name}
            type={type}
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            className={`w-full ${
              Icon ? 'pl-10' : 'pl-4'
            } pr-4 py-2.5 text-sm bg-white dark:bg-slate-900 border rounded-xl focus:outline-none focus:ring-2 transition-all text-slate-900 dark:text-slate-100 placeholder-slate-400 ${
              error
                ? 'border-rose-500 focus:ring-rose-500'
                : 'border-slate-200 dark:border-slate-800 focus:ring-indigo-500 dark:focus:ring-indigo-400'
            }`}
            {...props}
          />
        )}
      </div>

      {error ? (
        <p className="text-xs font-medium text-rose-500 mt-1">{error}</p>
      ) : helperText ? (
        <p className="text-xs text-slate-400 mt-1">{helperText}</p>
      ) : null}
    </div>
  );
};

export default FormInput;
