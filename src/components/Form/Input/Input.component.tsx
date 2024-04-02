'use client';

import { TextField } from '@mui/material';
import { forwardRef, Fragment } from 'react';
import { FieldError, UseFormRegisterReturn } from 'react-hook-form';

import './Input.styles.scss';

interface InputComponentType {
  label: string,
  error?: FieldError,
  name: string,
  inputType?: string,
  disabled?: boolean,
  register: UseFormRegisterReturn<string>,
}

const InputComponent = forwardRef((props: InputComponentType) => {
  const { name, disabled = false, label, error, register, inputType } = props;

  return (
    <Fragment key={label}>
      <TextField
        id={name}
        {...(inputType !== 'date' ? { label } : {})}
        {...(inputType === 'textarea' ? { multiline: true, rows: 4 } : {})}
        type={inputType}
        error={!!error}
        disabled={disabled}
        fullWidth
        helperText={error?.message}
        {...register}
      />
    </Fragment>
  );
});

export default InputComponent;
