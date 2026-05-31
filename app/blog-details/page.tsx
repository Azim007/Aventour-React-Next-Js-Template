
import Layout from "@/components/layout/Layout";
import Image from "next/image";
import Link from "next/link";
import Award_Section from "@/components/sections/home1/Award";

export default function Blog_Details_Page() {


    return (
        <div className="body-bg-1">
            <Layout headerStyle={1} footerStyle={1}>
                <section className="page-title pt_150 pb_150 centred">
                    <div className="bg-layer" style={{ backgroundImage: "url(/assets/images/background/page-title.jpg)" }}></div>
                    <div className="auto-container">
                        <div className="content-box">
                            <div className="category-box"><i className="flaticon-calendar-1"></i><span>Travel Tips</span></div>
                            <h2>How to Travel Smart: Tips for <br />First-time Travelers</h2>
                            <ul className="post-info">  
                                <li><Image src="/assets/images/icons/icon-59.png" alt="Icon" width={14} height={14} priority /><span>Jul 14, 2025</span></li>
                                <li><Image src="/assets/images/icons/icon-60.png" alt="Icon" width={14} height={14} priority /><Link href="/blog-details">J.Langer</Link></li>
                                <li><Image src="/assets/images/icons/icon-61.png" alt="Icon" width={14} height={14} priority /><span>20 Cmts</span></li>
                            </ul>
                        </div>
                    </div>
                </section>

                <section className="sidebar-page-container p_relative sec-pad-3">
                    <div className="auto-container">
                        <div className="row clearfix">
                            <div className="col-lg-8 col-md-12 col-sm-12 content-side">
                                <div className="blog-details-content">
                                    <div className="content-one mb_35">
                                        <figure className="image-box"><Image src="/assets/images/news/news-28.jpg" alt="Image" width={770} height={550} priority /></figure>
                                        <p>Traveling for the first time is exciting but can also feel overwhelming. With a little preparation and the right mindset, your journey can be smooth and memorable. This guide offers smart, practical tips to help first-time travelers explore with confidence, stay safe, and make the most of every adventure.</p>
                                    </div>
                                    <div className="content-two pb_10">
                                        <div className="group-title mb_20">
                                            <h2>Smart Planning & Flexibility</h2>
                                        </div>
                                        <div className="inner-box">
                                            <div className="single-item">
                                                <div className="icon-box"><Image src="/assets/images/icons/icon-74.png" alt="Icon" width={16} height={16} priority /></div>
                                                <div className="inner">
                                                    <h3>Plan, But Stay Flexible</h3>
                                                    <p>Research your destination, create a loose itinerary, and book essentials like flights and accommodation in advance.</p>
                                                </div>
                                            </div>
                                            <div className="single-item">
                                                <div className="icon-box"><Image src="/assets/images/icons/icon-74.png" alt="Icon" width={16} height={16} priority /></div>
                                                <div className="inner">
                                                    <h3>Pack Light & Right</h3>
                                                    <p>Avoid overpacking. Stick to versatile clothing, limit shoes, and always check the weather forecast. A power bank, reusable water bottle.</p>
                                                </div>
                                            </div>
                                            <blockquote>
                                                <div className="bg-image" style={{ backgroundImage: "url(/assets/images/resource/quote-bg.jpg)" }}></div>
                                                <div className="quote-icon">
                                                    <div className="shape" style={{ backgroundImage: "url(/assets/images/shape/shape-13.png)" }}></div>
                                                    <Image src="/assets/images/icons/icon-16.png" alt="Icon" width={165} height={175} priority />
                                                </div>
                                                <h3>Travel is the only thing you buy that makes <br />you richer.</h3>
                                                <span className="name">Silvester Scott</span>
                                            </blockquote>
                                            <div className="single-item">
                                                <div className="icon-box"><Image src="/assets/images/icons/icon-74.png" alt="Icon" width={16} height={16} priority /></div>
                                                <div className="inner">
                                                    <h3>Budget Wisely</h3>
                                                    <p>Track your expenses daily. Use travel apps to convert currency, split bills, and find cheap eats. Always have some local cash, but avoid carrying too much.</p>
                                                </div>
                                            </div>
                                            <div className="single-item">
                                                <div className="icon-box"><Image src="/assets/images/icons/icon-74.png" alt="Icon" width={16} height={16} priority /></div>
                                                <div className="inner">
                                                    <h3>Know Local Customs & Etiquette</h3>
                                                    <p>A little cultural awareness goes a long way. Learn a few basic phrases, understand common gestures, and follow local dress codes to show respect.</p>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="content-three mb_35">
                                        <div className="group-title mb_20">
                                            <h2>Making the Most of Your Trip</h2>
                                        </div>
                                        <p>Travel is more than just checking places off a list — it&apos;s about immersing yourself in the experience, creating lasting memories, and being open to the unexpected. Here&apos;s how to truly make the most of your journey:</p>
                                        <ul className="list-item clearfix">
                                            <li><i className="flaticon-takeoff"></i><span>Leave space in your itinerary for unplanned moments and surprises.</span></li>
                                            <li><i className="flaticon-takeoff"></i><span>Rushing can cause you to miss the magic right around you.</span></li>
                                            <li><i className="flaticon-takeoff"></i><span>Writing helps you remember details and reflect on your journey.</span></li>
                                            <li><i className="flaticon-takeoff"></i><span>Real travel wisdom often comes from everyday people you meet.</span></li>
                                        </ul>
                                    </div>
                                    <div className="content-four pb_30">
                                        <h6><Image src="/assets/images/icons/icon-75.png" alt="Icon" width={14} height={16} priority /><span>Post Tags</span></h6>
                                        <ul className="tags-list clearfix">
                                            <li><Link href="/blog-details">Budget</Link></li>
                                            <li><Link href="/blog-details">Deals</Link></li>
                                            <li><Link href="/blog-details">Guide</Link></li>
                                        </ul>
                                    </div>
                                    <div className="post-nav mb_35">
                                        <div className="post-nav-btn">
                                            <div className="single-btn">
                                                <h5><Image src="/assets/images/icons/icon-77.png" alt="Icon" width={18} height={16} priority /><span>Prev Post</span></h5>
                                                <h4><Link href="/blog-details">New Adventures Await: 8 Fresh <br />Tours Just Launched</Link></h4>
                                            </div>
                                            <div className="single-btn align-3">
                                                <h5><span>Next Post</span><Image src="/assets/images/icons/icon-76.png" alt="Icon" width={18} height={16} priority /></h5>
                                                <h4><Link href="/blog-details">Travel Budgeting 101: Save Without <br />Missing Out</Link></h4>
                                            </div>
                                        </div>
                                        <div className="btn-box">
                                            <Link href="/blog"><Image src="/assets/images/icons/icon-78.png" alt="Icon" width={18} height={18} priority /><span>Back to Blog</span></Link>
                                        </div>
                                    </div>
                                    <div className="comment-box mb_30">
                                        <div className="group-title mb_25">
                                            <h2>Comments</h2>
                                        </div>
                                        <div className="comment-inner">
                                            <div className="single-comment-box">
                                                <figure className="comment-thumb"><Image src="/assets/images/news/comment-1.jpg" alt="Image" width={70} height={70} priority /></figure>
                                                <div className="comment-text">
                                                    <h4>Steven Rich, <span>10 Jun, 2025 / 08.45 am</span></h4>
                                                    <p>Gain is there anyone who loves or pursues or desires to obtain pain of itself, because occur in which toil and pain can procure him some great.</p>
                                                    <Link href="/blog-details"><Image src="/assets/images/icons/icon-79.png" alt="Icon" width={14} height={14} priority /><span>Reply</span></Link>
                                                </div>
                                            </div>
                                            <div className="single-comment-box">
                                                <figure className="comment-thumb"><Image src="/assets/images/news/comment-2.jpg" alt="Image" width={70} height={70} priority /></figure>
                                                <div className="comment-text">
                                                    <h4>Liam benjmin, <span>08 Jun, 2025 / 10.15 am</span></h4>
                                                    <p>Ever undertakes laborious physical exercise, except to obtain some advantages from it but who has any right to find fault.</p>
                                                    <Link href="/blog-details"><Image src="/assets/images/icons/icon-79.png" alt="Icon" width={14} height={14} priority /><span>Reply</span></Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="comment-form-area">
                                        <div className="group-title">
                                            <h2>Leave Your Comments</h2>
                                            <p>Your email address will not be published. Required fields are marked *</p>
                                        </div>
                                        <div className="form-inner">
                                            <form method="post" action="/blog-details">
                                                <div className="row clearfix">
                                                    <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                                                        <textarea name="message" placeholder="Comments"></textarea>
                                                    </div>
                                                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                                        <input type="text" name="name" placeholder="Name" required />
                                                    </div>
                                                    <div className="col-lg-6 col-md-6 col-sm-12 form-group">
                                                        <input type="email" name="email" placeholder="Email" required />
                                                    </div>
                                                    <div className="col-lg-12 col-md-12 col-sm-12 form-group">
                                                        <div className="form-group check-box-two pt_6 pb_8">
                                                            <input className="check" type="checkbox" id="checkbox1" />
                                                            <label htmlFor="checkbox1">Save my name, email &amp; website in this browser for the next time I comment.</label>
                                                        </div>
                                                    </div>
                                                    <div className="col-lg-12 col-md-12 col-sm-12 form-group message-btn">
                                                        <button type="submit" className="theme-btn"><span>Post Comment</span><i className="flaticon-arrow"></i></button>
                                                    </div>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="col-lg-4 col-md-12 col-sm-12 sidebar-side">
                                <aside className="blog-sidebar ml_20">
                                    <div className="sidebar-widget search-widget">
                                        <div className="widget-title">
                                            <h3>Search</h3>
                                        </div>
                                        <div className="search-inner">
                                            <form action="/blog-details" method="post">
                                                <div className="form-group">
                                                    <input type="search" name="search-field" placeholder="keyword" required />
                                                    <button type="submit"><i className="flaticon-zoom"></i></button>
                                                </div>
                                            </form>
                                        </div>
                                    </div>
                                    <div className="sidebar-widget author-widget">
                                        <div className="widget-title">
                                            <h3>About Author</h3>
                                        </div>
                                        <div className="widget-content centred pt_10">
                                            <figure className="author-image"><Image src="/assets/images/news/author-1.jpg" alt="Image" width={150} height={150} priority /></figure>
                                            <h4>M.Hassan, <span>Travel Writer</span></h4>
                                            <p> Sharing travel tales from around the globe, with heart.</p>
                                            <ul className="social-links">
                                                <li><Link href="/blog-3"><i className="flaticon-facebook-app-symbol"></i></Link></li>
                                                <li><Link href="/blog-3"><i className="flaticon-twitter"></i></Link></li>
                                                <li><Link href="/blog-3"><i className="flaticon-instagram-logo"></i></Link></li>
                                                <li><Link href="/blog-3"><i className="flaticon-youtube"></i></Link></li>
                                            </ul>
                                            <div className="link-box"><Link href="/blog-3"><span>Read My All Post</span><i className="flaticon-arrow"></i></Link></div>
                                        </div>
                                    </div>
                                    <div className="sidebar-widget category-widget">
                                        <div className="widget-title">
                                            <h3>Categories</h3>
                                        </div>
                                        <div className="widget-content">
                                            <ul className="category-list clearfix">
                                                <li><Link href="/blog-details"><span>Agency News</span><span>10</span></Link></li>
                                                <li><Link href="/blog-details"><span>Day Trips</span><span>2</span></Link></li>
                                                <li><Link href="/blog-details"><span>Destinations</span><span>6</span></Link></li>
                                                <li><Link href="/blog-details"><span>Private Travel</span><span>14</span></Link></li>
                                                <li><Link href="/blog-details"><span>Travel Guides</span><span>8</span></Link></li>
                                                <li><Link href="/blog-details"><span>Travel Tips</span><span>5</span></Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                    <div className="sidebar-widget post-widget">
                                        <div className="widget-title">
                                            <h3>Popular Post</h3>
                                        </div>
                                        <div className="post-inner">
                                            <article className="post">
                                                <figure className="image-box"><Image src="/assets/images/resource/post-1.jpg" alt="Image" width={80} height={80} priority /></figure>
                                                <div className="inner">
                                                    <h4><Link href="/blog-details">New Adventures Await: 8 Fresh Tours Just Launched</Link></h4>
                                                    <div className="post-date"><i className="flaticon-calendar-1"></i><span>Jun 10, 2025</span></div>
                                                </div>
                                            </article>
                                            <article className="post">
                                                <figure className="image-box"><Image src="/assets/images/resource/post-2.jpg" alt="Image" width={80} height={80} priority /></figure>
                                                <div className="inner">
                                                    <h4><Link href="/blog-details">Travel Budgeting 101: Save Without Missing Out</Link></h4>
                                                    <div className="post-date"><i className="flaticon-calendar-1"></i><span>May 14, 2025</span></div>
                                                </div>
                                            </article>
                                            <article className="post">
                                                <figure className="image-box"><Image src="/assets/images/resource/post-3.jpg" alt="Image" width={80} height={80} priority /></figure>
                                                <div className="inner">
                                                    <h4><Link href="/blog-details">Wellness Retreats That&apos;ll Reboot Your Soul</Link></h4>
                                                    <div className="post-date"><i className="flaticon-calendar-1"></i><span>May 10, 2025</span></div>
                                                </div>
                                            </article>
                                        </div>
                                    </div>
                                    <div className="sidebar-widget tags-widget">
                                        <div className="widget-title">
                                            <h3>Popular Tags</h3>
                                        </div>
                                        <div className="widget-content">
                                            <ul className="tags-list clearfix">
                                                <li><Link href="/blog-details">Budget</Link></li>
                                                <li><Link href="/blog-details">Deals</Link></li>
                                                <li><Link href="/blog-details">Guide</Link></li>
                                                <li><Link href="/blog-details">Insurance</Link></li>
                                                <li><Link href="/blog-details">Package</Link></li>
                                                <li><Link href="/blog-details">Places</Link></li>
                                                <li><Link href="/blog-details">Review</Link></li>
                                                <li><Link href="/blog-details">Solo Travel</Link></li>
                                                <li><Link href="/blog-details">Tips</Link></li>
                                                <li><Link href="/blog-details">Travel Diaries</Link></li>
                                            </ul>
                                        </div>
                                    </div>
                                </aside>
                            </div>
                        </div>
                    </div>
                </section>
                <Award_Section/>
            </Layout>
        </div>
    )
}
