import React from 'react';

interface FileInputProps {
  multiple?: boolean;
}
export const FileInput = (props:FileInputProps) => {
  const { multiple } = props;
  return (
    <div>FileInput</div>
  );
};
