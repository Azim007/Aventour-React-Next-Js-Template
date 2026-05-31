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
  handlePopup: () => void;
};

export default function Header4({ scroll, handleMobileMenu, handlePopup }: Header1Props) {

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
      <header className={`main-header header-style-four ${scroll ? "fixed-header" : ""}`}>
        <div className="header-shape" style={{ backgroundImage: "url(/assets/images/shape/shape-45.png)" }}></div>
        <div className="outer-container">
            <div className="header-lower">
                <div className="outer-box pl_30 pr_30">
                    <div className="left-column">
                        <figure className="logo-box"><Link href="/index-3"><Image src="/assets/images/logo-2.png" alt="Logo" width={249} height={48} priority /></Link></figure>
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
                        </div>
                    </div>
                    <div className="menu-right-content">
                        <div className="support-box"><div className="icon"><Image src="/assets/images/icons/icon-62.png" alt="Icon" width={20} height={18} priority /></div><span>Talk to Us</span> <Link href="tel:+80045678901">+800 45 6789 01</Link></div>
                        <div className="language-box">
                            <div className="icon"><Image src="/assets/images/icons/icon-23.png" alt="Icon" width={24} height={24} priority /></div>
                            <span className="text">Lang:</span>
                            <div className="select-box">
                                <CustomSelect options={options} placeholder="En" onChange={handleSelectChange} />
                            </div>
                        </div>
                        <div className="search-toggler" onClick={handlePopup}><i className="flaticon-zoom"></i></div>
                    </div>
                </div>
            </div>
        </div>

        {/* sticky header */}
        <div className={`sticky-header ${scroll ? "animated slideInDown" : ""}`}>
            <div className="outer-container pl_30 pr_30">
                    <div className="outer-box">
                        <div className="left-column">
                            <figure className="logo-box"><Link href="/index-3"><Image src="/assets/images/logo.png" alt="Logo" width={249} height={48} priority /></Link></figure>
                            <div className="menu-area clearfix">
                                <nav className="main-menu clearfix">
                                    <Menu/>
                                </nav>
                            </div>
                        </div>
                        <div className="menu-right-content">
                            <div className="support-box"><div className="icon"><Image src="/assets/images/icons/icon-62.png" alt="Icon" width={20} height={18} priority /></div><span>Talk to Us</span> <Link href="tel:+80045678901">+800 45 6789 01</Link></div>
                            <div className="language-box">
                                <div className="icon"><Image src="/assets/images/icons/icon-23.png" alt="Icon" width={24} height={24} priority /></div>
                                <span className="text">Lang:</span>
                                <div className="select-box">
                                    <CustomSelect options={options} placeholder="En" onChange={handleSelectChange} />
                                </div>
                            </div>
                            <div className="search-toggler" onClick={handlePopup}><i className="flaticon-zoom"></i></div>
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
