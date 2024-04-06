'use client';

import { FormControl, FormHelperText, IconButton, InputAdornment, InputLabel, OutlinedInput, TextField } from '@mui/material';
import { forwardRef, Fragment, useState } from 'react';
import { FieldError, UseFormRegisterReturn } from 'react-hook-form';

import './Input.styles.scss';
import { VisibilityOff, Visibility } from '@mui/icons-material';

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

  const [showPassword, setShowPassword] = useState(false);

  const handleClickShowPassword = () => setShowPassword((show) => !show);

  const handleMouseDownPassword = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
  };

  return (
    <Fragment key={label}>
      <FormControl fullWidth variant="outlined">
        <InputLabel error={Boolean(error)} htmlFor={`input-field-${name}`}>{label}</InputLabel>
        <OutlinedInput
          id={`input-field-${name}`}
          error={Boolean(error)}
          disabled={disabled}
          // value={register.value || ''}
          inputProps={{
            shrink: true,
          }}
          {...(inputType === 'password') ? {
            type: showPassword ? 'text' : 'password',
            endAdornment: (
              <InputAdornment position="end">
                <IconButton
                  aria-label="toggle password visibility"
                  onClick={handleClickShowPassword}
                  onMouseDown={handleMouseDownPassword}
                  edge="end"
                >
                  {showPassword ? <VisibilityOff /> : <Visibility />}
                </IconButton>
              </InputAdornment>
            )
          }
          : {
            type: inputType
          }}
          {...register}
          label={label}
          // {...(inputType !== 'date' ? { label } : {})}
          name={name}
          fullWidth
        />
        <FormHelperText error={Boolean(error)}>{error?.message}</FormHelperText>
      </FormControl>
    </Fragment>
  );
});

export default InputComponent;
