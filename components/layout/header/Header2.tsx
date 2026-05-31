import { logger } from "@/lib/logger";
import Link from "next/link";
import Image from "next/image";
import MobileMenu from "../MobileMenu";
import Menu from "../Menu";
import CustomSelect from "@/components/elements/CustomSelect";

// ✅ Define props type
type Header1Props = {
  scroll: boolean;
  handleMobileMenu: () => void;
  handleSidebar: () => void;
  handlePopup: () => void;
};

export default function Header2({ scroll, handleMobileMenu, handleSidebar, handlePopup }: Header1Props) {

    const options = [
        { value: "0", label: "Ch" },
        { value: "1", label: "Sp" },
        { value: "2", label: "Tu" },
        { value: "3", label: "Jp" },
    ];

    const handleSelectChange = (value: string) => {
        logger.log("Selected value:", value);
    };

  return (
    <>
      {/* main header */}
      <header className={`main-header header-style-two ${scroll ? "fixed-header" : ""}`}>
        
        <div className="outer-container">
            <div className="header-top-two">
                <div className="top-inner">
                    <figure className="logo"><a href="/index-2"><Image src="/assets/images/logo.png" alt="Logo" width={249} height={48} priority /></a></figure>
                    <div className="language-box">
                        <div className="icon"><Image src="/assets/images/icons/icon-23.png" alt="Icon" width={24} height={24} priority /></div>
                        <span className="text">Lang:</span>
                        <div className="select-box">
                            <CustomSelect options={options} placeholder="En" onChange={handleSelectChange} />
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="header-lower">
                <div className="outer-box pl_30 pr_30">
                    <div className="menu-area clearfix">
                        
                        <div className="mobile-nav-toggler" onClick={handleMobileMenu}>
                            <i className="icon-bar"></i>
                            <i className="icon-bar"></i>
                            <i className="icon-bar"></i>
                        </div>
                        <nav className="main-menu navbar-expand-md navbar-light">
                            <div className="collapse navbar-collapse show clearfix" id="navbarSupportedContent">
                                <Menu/>
                            </div>
                        </nav>
                        <div className="search-toggler" onClick={handlePopup}><i className="flaticon-zoom"></i></div>
                    </div>
                    <div className="menu-right-content">
                        <span className="text">Have a trip in mind?</span>
                        <div className="support-box">
                            <div className="icon-box"><Image src="/assets/images/icons/icon-24.png" alt="Icon" width={24} height={24} priority /></div>
                            <div className="inner">
                                <Link href="tel:+80045678901">+800 45 6789 01</Link><br />
                                <Link href="mailto:sendmail@example.com">sendmail@example.com</Link>
                            </div>
                        </div>
                        <div className="sidebar-toggler" onClick={handleSidebar}><Image src="/assets/images/icons/icon-4.png" alt="Icon" width={26} height={17} priority /></div>
                    </div>
                </div>
            </div>
        </div>

        {/* sticky header */}
        <div className={`sticky-header ${scroll ? "animated slideInDown" : ""}`}>
            <div className="outer-container">
                <div className="outer-box">
                    <div className="menu-area clearfix">
                        <nav className="main-menu clearfix">
                            <Menu/>
                        </nav>
                        <div className="search-toggler" onClick={handlePopup}><i className="flaticon-zoom"></i></div>
                    </div>
                    <div className="menu-right-content">
                        <span className="text">Have a trip in mind?</span>
                        <div className="support-box">
                            <div className="icon-box"><Image src="/assets/images/icons/icon-24.png" alt="Icon" width={24} height={24} priority /></div>
                            <div className="inner">
                                <Link href="tel:+80045678901">+800 45 6789 01</Link><br />
                                <Link href="mailto:sendmail@example.com">sendmail@example.com</Link>
                            </div>
                        </div>
                        <div className="sidebar-toggler" onClick={handleSidebar}><Image src="/assets/images/icons/icon-4.png" alt="Icon" width={26} height={17} priority /></div>
                    </div>
                </div>
            </div>
        </div>

        {/* ✅ Fixed MobileMenu props */}
        <MobileMenu
          isSidebar={false}
          handleMobileMenu={handleMobileMenu}
        />
      </header>
    </>
  );
}
