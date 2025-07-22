'use client';

import { Fragment, forwardRef, useEffect, useImperativeHandle } from 'react';
import { useForm } from 'react-hook-form';
import { Box, Button, SxProps, Theme } from '@mui/material';
import InputComponent from './Input/Input.component';
import SelectComponent from './Select/Select';
import { FileInput } from './FileInput/FileInput';

import './Form.styles.scss';

interface FormComponentType {
  fields: FormFieldType[],
  className?: string,
  sx?: SxProps<Theme>,
  formData: { [key: string]: string },
  setformData: (data: { [key: string]: string }) => void
  addValidation?: (data: { [key: string]: string }) => void
  showButton?: boolean;
  buttonText?: string;
  buttonFullwidth?: boolean;
}

export const FormComponent = forwardRef((props: FormComponentType, ref) => {
  const { fields, className, sx, formData, buttonFullwidth = false, setformData, addValidation, showButton = true, buttonText = 'Submit' } = props;
  const { register, watch, control, getValues, handleSubmit, formState, reset } = useForm({ defaultValues: formData });
  const { errors, isValid, isSubmitting } = formState;

  useImperativeHandle(ref, () => ({
    submitForm() {
      const submit = handleSubmit(onSubmit);
      submit();
      if (!isValid) throw new Error('Form is not valid');
      return getValues();
    },
    resetForm() {
      reset();
      return getValues();
    }
  }));

  const onSubmit = () => {
    // setformData(getValues());//saving value to faromadata
    const rangeDate = (getValues());
    setformData(rangeDate);
  };

  return (
    <Box className={`form-container ${className}`} sx={sx}>
      {
        fields.map((field) => {
          switch (field.type) {
            case 'text': case 'textarea': case 'password': return <Fragment key={field.name}><InputComponent inputType={field.type} error={errors[field.name]} name={field.name} label={field.label} register={register(field.name, { ...field.validation })} /></Fragment>;
            case 'number': return <Fragment key={field.name}><InputComponent inputType={field.type} error={errors[field.name]} name={field.name} label={field.label} register={register(field.name, { valueAsNumber: true, ...field.validation })} /></Fragment>;
            case 'date': return <Fragment key={field.name}><InputComponent inputType={field.type} error={errors[field.name]} name={field.name} label={field.label} register={register(field.name, { valueAsDate: true, ...field.validation })} /></Fragment>;
            case 'textarea': return <Fragment key={field.name}><InputComponent inputType={field.type} error={errors[field.name]} name={field.name} label={field.label} register={register(field.name, { ...field.validation })} /></Fragment>;
            case 'tel': return <Fragment key={field.name}><InputComponent inputType={field.type} error={errors[field.name]} name={field.name} label={field.label} register={register(field.name, { ...field.validation })} /></Fragment>;
            case 'select': case 'multiselect': {
              if (!field.option || field.option?.length === 0) return null;
              return (
                <Fragment key={field.name}>
                  <SelectComponent control={control} option={field.option ?? []} inputType={field.type} error={errors[field.name]} name={field.name} label={field.label} register={register(field.name, { ...field.validation })} />
                </Fragment>
              );
            }
            case 'file': return <Fragment key={field.name}><FileInput name={field.name} label={field.label} error={errors[field.name]} register={register(field.name, { ...field.validation })} /></Fragment>;
            default: return null;
          }
        })
      }
      {showButton && <Button fullWidth={buttonFullwidth} disabled={isSubmitting} onClick={handleSubmit(onSubmit)} variant="contained" color="primary">{buttonText}</Button>}
    </Box>
  );
});
