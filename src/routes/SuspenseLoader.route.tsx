import { FC, Suspense } from 'react';
import { JSX } from 'react/jsx-runtime';

import { Loader } from 'src/components/Loader';

const SuspenseLoader = (Component: FC) => (props: JSX.IntrinsicAttributes) => (
  <Suspense fallback={<Loader />}>
    <Component {...props} />
  </Suspense>
);

export default SuspenseLoader;
