import Link from "next/link";
import Image from "next/image";

type SidebarPopupProps = {
  isOpen: boolean;
  onClose: () => void;
};

const SidebarPopup: React.FC<SidebarPopupProps> = ({ isOpen, onClose }) => {
  return (

    <div id="sidebar-popup" className={`sidebar-popup ${isOpen ? "popup-visible" : ""}`}>
        <div className="popup-inner">
            <div className="close-popup" onClick={onClose}><i className="flaticon-failed"></i></div>
            <figure className="logo-box"><Link href="/"><Image src="/assets/images/logo-2.png" alt="Logo" width={249} height={48} priority /></Link></figure>
            <div className="form-inner">
                <form action="/" method="post">
                    <div className="form-group">
                        <label>Email</label>
                        <input type="email" name="email" placeholder="hello@example.com" required />
                    </div>
                    <div className="form-group">
                        <label>Password</label>
                        <input type="password" name="password" placeholder="your password" required />
                    </div>
                    <div className="forgot-password">
                        <div className="check-box-one">
                            <input className="check" type="checkbox" id="checkbox0" />
                            <label htmlFor="checkbox0">Remember Me</label>
                        </div>
                        <button type="button">Forgot</button>
                    </div>
                    <div className="message-btn mb_17">
                        <button type="submit" className="theme-btn "><span>Appointment</span><i className="flaticon-arrow"></i></button>
                    </div>
                    <div className="text-box">
                        <p>New customer? <Link href="/">Create account.</Link></p>
                    </div>
                </form>
            </div>
            <div className="inner-box">
                <div className="icon-box"><i className="flaticon-calendar-1"></i></div>
                <div className="light-icon"><i className="flaticon-calendar-1"></i></div>
                <h3>Get <span>Custom <br />Tour</span> Solutions Now!</h3>
                <Link href="/" className="theme-btn secondary-bg"><span>Appointment</span><i className="flaticon-arrow"></i></Link>
            </div>
            <div className="copyright">
                <p>Copyrights &copy; {new Date().getFullYear()} <Link href="/">Aventour</Link>, All Rights Reserved.</p>
            </div>
        </div>
    </div>
  );
};

export default SidebarPopup;
