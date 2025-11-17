import React, { useEffect, useState, useMemo, useRef } from 'react'
import './index.css'

export default function DropdownMenu({index, showFiltersIndex, setShowFiltersIndex, title, dropdownItems, dropdownItemsSelected, setDropdownItemsSelected }) {



     const divRef = useRef(null);
  
      // Click outside handler
    useEffect(() => {
      function handleClickOutside(event) {
        if (divRef.current && !divRef.current.contains(event.target)) {
          setShowFiltersIndex(null);
        }
      }
  
      document.addEventListener("click", handleClickOutside);
      return () => {
        document.removeEventListener("click", handleClickOutside);
      };
    }, []);

    const inputRef = useRef(null);
    const scrollRef = useRef(null);


    const [searchQuery, setSearchQuery] = useState('')


    const filteredItems = useMemo(() => {
        return dropdownItems.filter(item =>
            item.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }, [dropdownItems, searchQuery]);


    useEffect(() => {
       setTimeout(() => {
         setSearchQuery('')
       }, 300);
    }, [showFiltersIndex])

    useEffect(() => {
  if (scrollRef.current) {
   scrollRef.current.scrollTo({
      top: 0,
      behavior: 'smooth',
    });
  }
}, [dropdownItemsSelected]);


    return (
        <div  ref={divRef} className='feedFilterItemWrapper'>
            <div onClick={() => setShowFiltersIndex(showFiltersIndex === index ? null : index)} className={dropdownItemsSelected.length > 0 ? 'feedFilterItemSelector feedFilterItemSelectorSelected' : 'feedFilterItemSelector'}>
                <div className='feedFilterItemSelectorText'>
                    {title}
                </div>
                {dropdownItemsSelected.length > 0 ? <div className='feedFilterItemSelectorAmount'>
                    {dropdownItemsSelected.length}
                </div> : null}
                <svg style={showFiltersIndex === index ? {transform: 'rotate(-180deg) translateY(-1px)'} : {transform: 'rotate(0deg)'}} width="18" height="18" viewBox="0 0 19 19" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <g clipPath="url(#clip0_578_781)">
                        <path d="M13.9314 8.12292C13.6227 7.81417 13.1239 7.81417 12.8152 8.12292L9.74352 11.1946L6.67186 8.12292C6.36311 7.81417 5.86436 7.81417 5.55561 8.12292C5.24686 8.43167 5.24686 8.93042 5.55561 9.23917L9.18936 12.8729C9.49811 13.1817 9.99686 13.1817 10.3056 12.8729L13.9394 9.23917C14.2402 8.93834 14.2402 8.43167 13.9314 8.12292Z" fill="#ABACAE" />
                    </g>
                    <defs>
                        <clipPath id="clip0_578_781">
                            <rect width="19" height="19" fill="white" />
                        </clipPath>
                    </defs>
                </svg>

            </div>
            <div className={showFiltersIndex === index ? 'feedFilterItemBox' : 'feedFilterItemBox feedFilterItemBoxHidden'}>
                <div onClick={() => { setDropdownItemsSelected([]); setShowFiltersIndex(null) }} className='feedFilterItemBoxLine feedFilterItemBoxLineFirst'>
                    <svg width="16" height="15" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_344_3125)">
                            <path d="M16.0081 6.22563C16.3488 5.88493 16.3488 5.33257 16.0081 4.99187C15.6674 4.65118 15.1151 4.65118 14.7744 4.99187L10.5 9.26625L6.22563 4.99188C5.88493 4.65118 5.33257 4.65118 4.99187 4.99187C4.65118 5.33257 4.65118 5.88493 4.99187 6.22562L9.26625 10.5L4.99188 14.7744C4.65118 15.1151 4.65118 15.6674 4.99187 16.0081C5.33257 16.3488 5.88493 16.3488 6.22562 16.0081L10.5 11.7337L14.7744 16.0081C15.1151 16.3488 15.6674 16.3488 16.0081 16.0081C16.3488 15.6674 16.3488 15.1151 16.0081 14.7744L11.7337 10.5L16.0081 6.22563Z" fill="#ABACAE" />
                        </g>
                        <defs>
                            <clipPath id="clip0_344_3125">
                                <rect width="21" height="21" fill="white" />
                            </clipPath>
                        </defs>
                    </svg>
                    Reset
                </div>
               {
                title !== 'Platform' && title !== 'Tier' ?
                 <div className='feedFilterItemBoxTitle'>
                    <div className='feedFilterItemBoxTitleSearch'>
                        <input type='text'
                            placeholder='Search'
                            autoComplete="off"
                            autoCorrect="off"
                            autoCapitalize="off"
                            spellCheck="false"
                            ref={inputRef} 
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.currentTarget.value)}
                        />
                        <svg className='feedFilterItemBoxTitleSearchIcon' xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#9097a5"><path d="M18.031 16.6168L22.3137 20.8995L20.8995 22.3137L16.6168 18.031C15.0769 19.263 13.124 20 11 20C6.032 20 2 15.968 2 11C2 6.032 6.032 2 11 2C15.968 2 20 6.032 20 11C20 13.124 19.263 15.0769 18.031 16.6168ZM16.0247 15.8748C17.2475 14.6146 18 12.8956 18 11C18 7.1325 14.8675 4 11 4C7.1325 4 4 7.1325 4 11C4 14.8675 7.1325 18 11 18C12.8956 18 14.6146 17.2475 15.8748 16.0247L16.0247 15.8748Z"></path></svg>
                    
                         <svg onClick={() => {setSearchQuery('');  inputRef.current.focus();}} className='feedFilterItemBoxTitleSearchClose' viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_344_3125)">
                            <path d="M16.0081 6.22563C16.3488 5.88493 16.3488 5.33257 16.0081 4.99187C15.6674 4.65118 15.1151 4.65118 14.7744 4.99187L10.5 9.26625L6.22563 4.99188C5.88493 4.65118 5.33257 4.65118 4.99187 4.99187C4.65118 5.33257 4.65118 5.88493 4.99187 6.22562L9.26625 10.5L4.99188 14.7744C4.65118 15.1151 4.65118 15.6674 4.99187 16.0081C5.33257 16.3488 5.88493 16.3488 6.22562 16.0081L10.5 11.7337L14.7744 16.0081C15.1151 16.3488 15.6674 16.3488 16.0081 16.0081C16.3488 15.6674 16.3488 15.1151 16.0081 14.7744L11.7337 10.5L16.0081 6.22563Z" fill="#797e8a" />
                        </g>
                        <defs>
                            <clipPath id="clip0_344_3125">
                                <rect width="21" height="21" fill="#797e8a" />
                            </clipPath>
                        </defs>
                    </svg>
                    </div>
                </div>
                :
                null
               }
               <div ref={scrollRef} className='feedFilterItemBoxWrapper'>
  {
    [...filteredItems]
      .sort((a, b) => {
        const aChecked = dropdownItemsSelected.includes(a);
        const bChecked = dropdownItemsSelected.includes(b);
        return aChecked === bChecked ? 0 : aChecked ? -1 : 1;
      })
      .map((item, index) => {
        const isChecked = dropdownItemsSelected.includes(item);
        return (
          <div
            key={index}
            className='feedFilterItemBoxLine cursor-pointer flex items-center gap-2'
            onClick={() =>
              setDropdownItemsSelected((prev) =>
                isChecked
                  ? prev.filter((s) => s !== item)
                  : [...prev, item]
              )
            }
          >
            <div className={isChecked
              ? 'feedFilterItemBoxLineCheckBox feedFilterItemBoxLineCheckBoxChecked'
              : 'feedFilterItemBoxLineCheckBox'}
            >
              <div className={isChecked
                ? 'feedFilterItemBoxLineCheckBoxInner'
                : 'feedFilterItemBoxLineCheckBoxInner feedFilterItemBoxLineCheckBoxInnerHidden'}
              />
            </div>

            <span className={isChecked
              ? 'feedFilterItemBoxLineColor feedFilterItemBoxLineColorChecked'
              : dropdownItemsSelected.length > 0
                ? 'feedFilterItemBoxLineColor feedFilterItemBoxLineColorGray'
                : 'feedFilterItemBoxLineColor'}
            >
              {item}
            </span>
          </div>
        );
      })
  }
</div>

            </div>
        </div>
    )
}
