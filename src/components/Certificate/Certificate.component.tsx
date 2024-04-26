import React from 'react';

import './Certificate.styles.scss';

interface CertificateComponentProps {
  student: any;
}

export const CertificateComponent = (props:CertificateComponentProps) => {
  const { student } = props;
  return (
    <div>
      CertificateComponent
    </div>
  );
};
