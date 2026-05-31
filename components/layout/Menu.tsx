

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Menu() {
  const pathname = usePathname();

  // Checks if a path is active
  const isActive = (path: string) => pathname === path;

  // Checks if a parent dropdown should be active
  const isDropdownActive = (paths: string[]) => paths.some((path) => pathname.startsWith(path));

  return (
    <ul className="navigation clearfix">

        {/* Home */}
        <li className={`dropdown ${isDropdownActive([
            "/index-2",
            "/index-3",
            "/index-4"
            ]) || isActive("/")
            ? "current"
            : ""
        }`}>
            <Link href="#">Home</Link>
            <div className="megamenu">
              <div className="single-item">
                <div className="image-box">
                  <Link href="/">
                    <Image src="/assets/images/resource/menu-1.jpg" alt="Menu Image" width={400} height={500} priority />
                  </Link>
                </div>

                <h4 className={isActive("/") ? "current" : ""}>
                  <Link href="/">Home Page 01</Link>
                </h4>
              </div>

              <div className="single-item">
                <div className="image-box">
                  <Link href="/index-2">
                    <Image src="/assets/images/resource/menu-2.jpg" alt="Menu Image" width={400} height={500} priority />
                  </Link>
                </div>

                <h4 className={isActive("/index-2") ? "current" : ""}>
                  <Link href="/index-2">Home Page 02</Link>
                </h4>
              </div>

              <div className="single-item">
                <div className="image-box">
                  <Link href="/index-3">
                    <Image src="/assets/images/resource/menu-3.jpg" alt="Menu Image" width={400} height={500} priority />
                  </Link>
                </div>

                <h4 className={isActive("/index-3") ? "current" : ""}>
                  <Link href="/index-3">Home Page 03</Link>
                </h4>
              </div>

              <div className="single-item">
                <div className="image-box">
                  <Link href="/index-4">
                    <Image src="/assets/images/resource/menu-4.jpg" alt="Menu Image" width={400} height={500} priority />
                  </Link>
                </div>

                <h4 className={isActive("/index-4") ? "current" : ""}>
                  <Link href="/index-4">Home Page 04</Link>
                </h4>
              </div>
            </div>
      </li>

      {/* Destinations */}
      <li className={`dropdown ${isDropdownActive(["/destination-1", "/destination-2", "/destination-3", "/destination-4"]) ? "current" : ""}`}>
        <Link href="#">Destinations</Link>
        <ul>
          <li className={isActive("/destination-1") ? "current" : ""}><Link href="/destination-1">Discover the World</Link></li>
          <li className={isActive("/destination-2") ? "current" : ""}><Link href="/destination-2">Tour Categories</Link></li>
          <li className={isActive("/destination-3") ? "current" : ""}><Link href="/destination-3">Travel Styles</Link></li>
          <li className={isActive("/destination-4") ? "current" : ""}><Link href="/destination-4">Tripe Vibes</Link></li>
        </ul>
      </li>

      {/* Trip Plans */}
      <li className={`dropdown ${isDropdownActive(["/tour", "/tour-2", "/tour-details"]) ? "current" : ""}`}>
        <Link href="#">Trip Plans</Link>
        <ul>
          <li className={isActive("/tour") ? "current" : ""}><Link href="/tour">Popular Packages</Link></li>
          <li className={isActive("/tour-2") ? "current" : ""}><Link href="/tour-2">Traveler Favorites</Link></li>
          <li className={isActive("/tour-details") ? "current" : ""}><Link href="/tour-details">Single Tour</Link></li>
        </ul>
      </li>

      {/* About */}
      <li className={`dropdown ${isDropdownActive(["/about", "/team", "/gallery", "/gallery-2", "/faq", "/comingsoon", "/error"]) ? "current" : ""}`}>
        <Link href="#">About</Link>
        <ul>
          <li className={isActive("/about") ? "current" : ""}><Link href="/about">About Agency</Link></li>
          <li className={isActive("/team") ? "current" : ""}><Link href="/team">Our Team</Link></li>
          <li className={isActive("/gallery") ? "current" : ""}><Link href="/gallery">Gallery 01</Link></li>
          <li className={isActive("/gallery-2") ? "current" : ""}><Link href="/gallery-2">Gallery 02</Link></li>
          <li className={isActive("/faq") ? "current" : ""}><Link href="/faq">Faq&apos;s</Link></li>
          <li className={isActive("/comingsoon") ? "current" : ""}><Link href="/comingsoon">Coming Soon</Link></li>
          <li className={isActive("/error") ? "current" : ""}><Link href="/error">Error Page</Link></li>
        </ul>
      </li>

      {/* Blog */}
      <li className={`dropdown ${isDropdownActive(["/blog", "/blog-2", "/blog-3", "/blog-details"]) ? "current" : ""}`}>
        <Link href="#">Blog</Link>
        <ul>
          <li className={isActive("/blog") ? "current" : ""}><Link href="/blog">Grid View 01</Link></li>
          <li className={isActive("/blog-2") ? "current" : ""}><Link href="/blog-2">Grid View 02</Link></li>
          <li className={isActive("/blog-3") ? "current" : ""}><Link href="/blog-3">List View</Link></li>
          <li className={isActive("/blog-details") ? "current" : ""}><Link href="/blog-details">Single Post</Link></li>
        </ul>
      </li>
      
      <li className={isActive("/contact") ? "current" : ""}><Link href="/contact">Contact</Link></li>
    </ul>
  );
}
