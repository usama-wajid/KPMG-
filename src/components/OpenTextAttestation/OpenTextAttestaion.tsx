import React, { FC } from 'react';

import Typography from '../../components/Typography/Typography';
import ASSETS from '../../assets';

interface IProps {
  attestation: any;
}

const OpenTextAttestation: FC<IProps> = ({attestation }) => {
  // const handleClose = () => {
  //   setOpen(false);
  // };

  return (
      <div className='w-full pt-[25px] pb-[25px] max-w-[815px] bg-white p-[50px] rounded-[15px] relative'>
        <div className='max-h-[70vh] overflow-y-auto hide-scrollbar' >
        <Typography variant='h5' className='mt-[25px]' color="black">
          {attestation}
        </Typography>
        </div>
      </div>
  );
};

export default OpenTextAttestation;
