'use client';
import React from 'react';
import Link from "next/link";
import Image from "next/image";

type SearchPopupProps = {
  isPopup: boolean;
  handlePopup: () => void;
};

const SearchPopup: React.FC<SearchPopupProps> = ({ isPopup, handlePopup }) => {
  return (

    <div id="search-popup" className={`search-popup ${isPopup ? "popup-visible" : ""}`}>
        <div className="popup-inner">
            <div className="upper-box">
                <figure className="logo-box"><Link href="/"><Image src="/assets/images/logo.png" alt="Logo" width={249} height={48} priority /></Link></figure>
                <div className="close-search" onClick={handlePopup}><i className="fas fa-times"></i></div>
            </div>
            <div className="search-form">
                <form action="/" method="get">
                    <div className="form-group">
                        <input type="search" name="search-field" placeholder="Search here" required />
                        <button type="submit"><i className="flaticon-zoom"></i></button>
                    </div>
                </form>
            </div>
        </div>
    </div>
  );
};

export default SearchPopup;
