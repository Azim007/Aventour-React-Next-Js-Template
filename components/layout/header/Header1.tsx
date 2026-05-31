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

export default function Header1({ scroll, handleMobileMenu, handleSidebar }: Header1Props) {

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
      <header className={`main-header ${scroll ? "fixed-header" : ""}`}>
        
        <div className="large-container">
            <div className="header-top">
                <div className="bg-layer"></div>
                <div className="top-inner">
                    <p>Ready to Plan? <Image src="/assets/images/icons/icon-1.png" alt="Icon" width={20} height={18} priority /><Link href="tel:80045678901">+800 45 6789 01</Link> <span>( mo-sa 10am-7pm) </span></p>
                    <div className="right-column">
                        <ul className="info-list">
                            <li><Image src="/assets/images/icons/icon-2.png" alt="Icon" width={20} height={16} priority /><Link href="mailto:mailus@example.com">mailus@example.com</Link></li>
                            <li><Image src="/assets/images/icons/icon-3.png" alt="Icon" width={23} height={18} priority /><Link href="/">Must-See Moments</Link></li>
                        </ul>
                        <ul className="social-links">
                            <li><Link href="/"><i className="flaticon-twitter"></i></Link></li>
                            <li><Link href="/"><i className="flaticon-instagram-logo"></i></Link></li>
                        </ul>
                    </div>
                </div>
            </div>
            
            <div className="header-lower">
                <div className="outer-box pl_30 pr_30">
                    <figure className="logo"><Link href="/"><Image src="/assets/images/logo.png" alt="Logo" width={249} height={48} priority /></Link></figure>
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
                        <div className="btn-box"><Link href="/contact" className="theme-btn"><span>Book Now</span><i className="flaticon-arrow"></i></Link></div>
                        <div className="language-box">
                            <div className="icon"><i className="flaticon-globe"></i></div>
                            <div className="select-box">
                                <CustomSelect options={options} placeholder="En" onChange={handleSelectChange} />
                            </div>
                        </div>
                        <div className="sidebar-toggler" onClick={handleSidebar}><Image src="/assets/images/icons/icon-4.png" alt="Icon" width={26} height={17} priority /></div>
                    </div>
                </div>
            </div>
        </div>

        {/* sticky header */}
        <div className={`sticky-header ${scroll ? "animated slideInDown" : ""}`}>
            <div className="large-container">
                <div className="outer-box pl_30 pr_30">
                    <figure className="logo"><Link href="/"><Image src="/assets/images/logo.png" alt="Image" width={249} height={48} priority /></Link></figure>
                    <div className="menu-area clearfix">
                        <nav className="main-menu clearfix">
                            <Menu/>
                        </nav>
                    </div>
                    <div className="menu-right-content">
                        <div className="btn-box"><Link href="/contact" className="theme-btn"><span>Book Now</span><i className="flaticon-arrow"></i></Link></div>
                        <div className="language-box">
                            <div className="icon"><i className="flaticon-globe"></i></div>
                            <div className="select-box">
                                <CustomSelect options={options} placeholder="En" onChange={handleSelectChange} />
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
