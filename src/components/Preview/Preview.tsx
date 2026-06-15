import React, { FC } from 'react';
import { twMerge } from 'tailwind-merge';

const Preview: FC<{ url: File }> = ({ url }) => {
  return (
    <iframe
      title='PDF Preview'
      src={URL.createObjectURL(url) + '#toolbar=0'}
      className={twMerge(
        'w-full h-full pt-[22px] px-[22px] bg-transparent border-none outline-none'
      )}
      frameBorder={0}
      allow='cross-origin'
    />
  );
};

export default React.memo(Preview);
