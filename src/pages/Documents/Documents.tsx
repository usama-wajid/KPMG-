import React, { useState, useRef, useEffect } from 'react';

import { twMerge } from 'tailwind-merge';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { Dispatch, RootState } from '../../store';

import Typography from '../../components/Typography/Typography';
import Button from '../../components/Button/Button';
import MyAttesations from './components/MyAttesations';
import AllAttesations from './components/AllAttesations';
import KPMGScan from './components/KPMGScan';

import ASSETS from '../../assets';

export type ITEMS = 'my-attesations' | 'all-attesations' | 'kpmg-scan';

const Documents = () => {
  const slider = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');
  const [isSearched, setIsSearched] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);

  const handleChange = (e: any) => {
    const value = e.target.value;
    setSearchTerm(value);
    
    // If search term becomes empty, clear search state
    if (!value.trim()) {
      dispatch.attesation.setSearchedAttestation(null);
      setIsSearched(false);
    } else {
      setIsSearched(true);
    }
  };

  const dispatch = useDispatch<Dispatch>();

  const { allAttesations, myAttestations, searchedAttestation, activeTab, searchLoading } =
    useSelector((state: RootState) => state.attesation);

  const [active, setActive] = useState<ITEMS>(activeTab);
  const handleChangeActive = (val: ITEMS) => {
    setActive(val);
    dispatch.attesation.setActiveTab(val);
  };

  const handleAddDocument = () => {
    navigate('/add-document');
  };
  const handleSearchClick = () => {
    if (searchTerm.trim()) {
      setIsSearched(true);
    } else {
      dispatch.attesation.setSearchedAttestation(null);
      setIsSearched(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSearchClick();
    }
  };

  const handleSearchEmpty = () => {
      dispatch.attesation.setSearchedAttestation(null);
      setSearchTerm('');
      setIsSearched(false);
  };

  

  useEffect(() => {
    dispatch.attesation.handleGetAllAttesations();
    // eslint-disable-next-line
  }, []);

  useEffect(() => {
    if (slider.current) {
      if (active === 'my-attesations') {
        slider.current.style.left = '3px';
      } else if (active === 'kpmg-scan') {
        slider.current.style.left = 'calc(66.66% - 3px)';
      } else {
        slider.current.style.left = 'calc(33.33%)';
      }
    }
  }, [active]);

  // Client-side search by title only
  const getFilteredAttestations = (attestations: any[]) => {
    if (!searchTerm.trim() || !isSearched) {
      return attestations;
    }
    return attestations.filter(attestation => 
      attestation.name?.toLowerCase().includes(searchTerm.toLowerCase())
    );
  };

  const filteredMyAttestations = getFilteredAttestations(myAttestations);
  const filteredAllAttestations = getFilteredAttestations(allAttesations);
  return (
    <div className='flex-grow bg-white shadow-auth_box rounded-[15px] p-[50px] flex flex-col mb-[104px]'>
      <div className='flex items-center justify-between'>
        <div>
          <Typography variant='h2' className='font-[264] text-[32px] leading-[40px] '>
            Attestations
          </Typography>
          <Typography variant='h6' color='grey'>
          Click on any document below to view details, add revisions, and share the EAS transaction record.
          </Typography>
        </div>
        <Button
          label='Add New'
          variant='primary'
          leftIcon={ASSETS.add}
          onClick={handleAddDocument}
        />
      </div>
      <div className='mt-10'>
        <div className='flex items-center gap-[15px] p-[3px]'>
          <div className='flex flex-grow h-[52px] bg-[#F2F2F7] rounded-3xl border border-k-border relative'>
            <div
              className='flex-1 flex items-center justify-center cursor-pointer'
              onClick={() => handleChangeActive('my-attesations')}
            >
              <Typography
                variant='h6'
                className={twMerge(
                  'z-10 transition-all font-medium ',
                  active === 'my-attesations' ? 'text-[#01021D]' : 'text-[#636366]'
                )}
              >
                My Attestations (
                {filteredMyAttestations.length || '0'}
                )
              </Typography>
            </div>
            <div
              className='flex-1 flex items-center justify-center  cursor-pointer'
              onClick={() => handleChangeActive('all-attesations')}
            >
              <Typography
                variant='h6'
                // color={active === 'all-attesations' ? 'black' : 'grey'}
                className={twMerge(
                  'z-10 transition-all font-medium text-[#636366]'
                )}
              >
                All Attestations (
                {filteredAllAttestations.length || 0}
                )
              </Typography>
            </div>
            <div
              className='flex-1 flex items-center justify-center  cursor-pointer'
              onClick={() => handleChangeActive('kpmg-scan')}
            >
              <Typography
                variant='h6'
                color={active === 'kpmg-scan' ? 'black' : 'grey'}
                className={twMerge(
                  'z-10 transition-allfont-medium text-[#636366]'
                )}
              >
                KPMG Scan
              </Typography>
            </div>
            <div
              ref={slider}
              className='slider w-[calc(33.33%)] absolute left-[3px] top-[3px] h-[calc(100%_-_6px)] rounded-3xl bg-white border border-k-border transition-all duration-300 shadow-tab_shadow'
            ></div>
          </div>
                <div className={twMerge('min-w-[331px] h-[52px]  bg-[#F2F2F7] rounded-3xl border border-k-border flex items-center overflow-hidden', searchTerm || isSearchFocused ? 'pr-[2px]' : 'pr-4' )}>

            <input
              type='text'
              className='flex-grow h-full outline-none border-none bg-transparent px-4 text-base placeholder:text-k-grey-text'
              placeholder='Attestation, UID, schema or address'
              value={searchTerm}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
                            onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
            />
            <div className='flex flex-row gap-3'>
            { searchTerm && (<img
              src={ASSETS.cross}
              alt='clear search'
              className='cursor-pointer hover:opacity-70 transition-opacity'
              onClick={handleSearchEmpty}
            />)}
            <img
              src={searchTerm ? ASSETS.search_white : ASSETS.search}
              alt='search'
              className={twMerge(
                'cursor-pointer hover:opacity-70 transition-opacity',
                searchTerm && 'bg-k-medium-blue rounded-full p-4 w-[46px] h-[46px]',
                isSearchFocused && !searchTerm && 'bg-k-grey-500 rounded-full p-4 w-[46px] h-[46px]'
              )}
              onClick={handleSearchClick}
            />
            </div>

          </div>
        </div>
      </div>
      <div className='mt-5'>
        {active === 'kpmg-scan' && <KPMGScan setTab={setActive} searchTerm={searchTerm} isSearched={isSearched} />}
        {active === 'all-attesations' && <AllAttesations searchLoading={searchLoading} filteredAttestations={filteredAllAttestations} />}
      </div>

      {active === 'my-attesations' && <MyAttesations searchLoading={searchLoading} filteredAttestations={filteredMyAttestations} />}
    </div>
  );
};

export default Documents;
