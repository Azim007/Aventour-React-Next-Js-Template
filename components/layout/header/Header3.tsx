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
};

export default function Header3({ scroll, handleMobileMenu, handleSidebar }: Header1Props) {

    const options = [
        { value: "0", label: "Sign in" },
        { value: "1", label: "Sign out" },
        { value: "2", label: "Sign up" },
        { value: "3", label: "New User" },
    ];

    const handleSelectChange = (value: string) => {
        logger.log("Selected value:", value);
    };

  return (
    <>
      {/* main header */}
      <header className={`main-header header-style-three ${scroll ? "fixed-header" : ""}`}>
        
        <div className="outer-container">
            <div className="header-top-three centred">
                <div className="top-inner">
                    <p><i className="flaticon-phone"></i><span>Let&apos;s plan your trip</span><Link href="tel:+80045678901">+800 45 6789 01</Link></p>
                </div>
            </div>
            
            <div className="header-lower">
                <div className="outer-box pl_30 pr_30">
                    <figure className="logo-box"><Link href="/index-3"><Image src="/assets/images/logo.png" alt="Logo" width={249} height={48} priority /></Link></figure>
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
                    <div className="menu-right-content">
                        <div className="user-box">
                            <div className="icon"><i className="flaticon-person"></i></div>
                            <div className="select-box">
                                <CustomSelect options={options} placeholder="Member" onChange={handleSelectChange} />
                            </div>
                        </div>
                        <div className="cart-box"><Link href="/index-3"><i className="flaticon-online-shopping"></i></Link></div>
                        <div className="sidebar-toggler" onClick={handleSidebar}><Image src="/assets/images/icons/icon-43.png" alt="Icon" width={26} height={17} priority /></div>
                    </div>
                </div>
            </div>
        </div>

    {/* sticky header */}
    <div className={`sticky-header ${scroll ? "animated slideInDown" : ""}`}>
        <div className="outer-container pl_30 pr_30">
                <div className="outer-box">
                    <figure className="logo-box"><a href="/index-3"><Image src="/assets/images/logo.png" alt="Logo" width={249} height={48} priority /></a></figure>
                    <div className="menu-area clearfix">
                        <nav className="main-menu clearfix">
                            <Menu/>
                        </nav>
                    </div>
                    <div className="menu-right-content">
                        <div className="user-box">
                            <div className="icon"><i className="flaticon-person"></i></div>
                            <div className="select-box">
                                <CustomSelect options={options} placeholder="Member" onChange={handleSelectChange} />
                            </div>
                        </div>
                        <div className="cart-box"><Link href="/index-3"><i className="flaticon-online-shopping"></i></Link></div>
                        <div className="sidebar-toggler" onClick={handleSidebar}><Image src="/assets/images/icons/icon-43.png" alt="Icon" width={26} height={17} priority /></div>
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
