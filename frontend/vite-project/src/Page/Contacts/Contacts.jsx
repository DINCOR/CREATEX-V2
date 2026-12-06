import { Link } from 'react-router-dom';
import './Contacts.scss';
import { photos } from '../../Photo';   


function Contacts() {
    return (
        <>
            <header className="header">
                <div className="header-container">
                    <div className="left">
                        <Link to="/">
                            <img src={photos.logo} alt="" className="logo" />
                        </Link>
                    </div>
                    <nav className="nav">
                        <Link to="/about" className="nav-link">
                            About Us
                        </Link>
                        <Link to="/courses" className="nav-link">
                            Courses
                        </Link>
                        <Link to="/events" className="nav-link">
                            Events
                        </Link>
                        <Link to="/blog" className="nav-link">
                            Blog
                        </Link>
                        <Link to="/contacts" className="nav-link nav-link-active">
                            Contacts
                        </Link>
                    </nav>
                    <div className="right">
                        <Link to="/contacts" className="btn-orange">
                            Get consultation
                        </Link>
                        <div className="login">
                            <img src={photos.loginIcon} alt="" className="login-icon" />
                            <Link to="/login" className="login-text">
                                Log in / Register
                            </Link>
                        </div>
                    </div>
                </div>
            </header>

            <main className="main">
                <section className="contact-info">
                    <div className="container">
                        <div className="info-left">
                            <p className="info-subtitle">CONTACT INFO</p>
                            <h1 className="info-title">Get in touch</h1>

                            <div className="info-list">
                                <div className="info-item">
                                    <img src={photos.chatIcon} alt="" className="info-icon" />
                                    <div className="info-text-cont">
                                        <p className="info-label">Talk to us:</p>
                                        <p className="info-value">hello@createx.com</p>
                                    </div>
                                </div>
                                <div className="info-item">
                                    <img src={photos.phoneIco} alt="" className="info-icon" />
                                    <div className="info-text-cont">
                                        <p className="info-label">Call us:</p>
                                        <p className="info-value">(405) 555-0128</p>
                                    </div>
                                </div>
                                <div className="info-item">
                                    <img src={photos.locationIcon} alt="" className="info-icon" />
                                    <div className="info-text-cont">
                                        <p className="info-label">Address:</p>
                                        <p className="info-value">
                                            2464 Royal Ln. Mesa, New Jersey 45463, USA
                                        </p>
                                    </div>
                                </div>
                            </div>

                            <div className="info-socials">
                                <p className="social-label">FOLLOW US:</p>
                                <div className="social-icons">
                                    <img src={photos.fbIcon} alt="" className="soc-icon" />
                                    <img src={photos.twIcon} alt="" className="soc-icon" />
                                    <img src={photos.ytIcon} alt="" className="soc-icon" />
                                    <img src={photos.tgIcon} alt="" className="soc-icon" />
                                    <img src={photos.igIcon} alt="" className="soc-icon" />
                                    <img src={photos.inIcon} alt="" className="soc-icon" />
                                </div>
                            </div>
                        </div>

                        <div className="info-right">
                            <iframe
                                className="map-frame"
                                title="Createx office location"
                                src="https://www.google.com/maps/embed?pb=!1m16!1m12!1m3!1d3047.896022554531!2d-74.25941042458642!3d40.189127369462014!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!2m1!1zMjQ2NCBSb3lhbCBMbiwg0KXQsNGD0Y3Qu9C7LCBOZXcgSmVyc2V5LCDQodCo0JA!5e0!3m2!1sru!2sru!4v1796555679057!5m2!1sru!2sru"
                                allowFullScreen
                                loading="lazy"
                                referrerPolicy="strict-origin-when-cross-origin"
                            />
                        </div>
                    </div>
                </section>

                <section className="contact-form-section">
                    <div className="container">
                        <div className="form-left">
                            <img src={photos.contactIllustration} alt="" className="form-pic" />
                        </div>
                        <div className="form-right">
                            <p className="form-subtitle">ANY QUESTIONS?</p>
                            <h2 className="form-title">Drop us a line</h2>

                            <div className="contact-form">
                                <div className="form-row">
                                    <div className="form-group">
                                        <p className="form-label">First Name*</p>
                                        <div className="form-input">
                                            <div className="input-spacer"></div>
                                            <p className="input-placeholder">Your first name</p>
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <p className="form-label">Last Name*</p>
                                        <div className="form-input">
                                            <div className="input-spacer"></div>
                                            <p className="input-placeholder">Your last name</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="form-row">
                                    <div className="form-group">
                                        <p className="form-label">Email*</p>
                                        <div className="form-input">
                                            <div className="input-spacer"></div>
                                            <p className="input-placeholder">Your working email</p>
                                        </div>
                                    </div>
                                    <div className="form-group">
                                        <p className="form-label">Phone</p>
                                        <div className="form-input">
                                            <div className="input-spacer"></div>
                                            <p className="input-placeholder">Your phone number</p>
                                        </div>
                                    </div>
                                </div>
                                <div className="form-group">
                                    <p className="form-label">Message*</p>
                                    <div className="form-input textarea">
                                        <div className="input-spacer"></div>
                                        <p className="input-placeholder">Your message</p>
                                    </div>
                                </div>

                                <div className="form-bottom">
                                    <div className="form-check">
                                        <div className="checkbox-box">
                                            <input type="checkbox" />
                                        </div>
                                        <p className="check-text">
                                            I agree to receive communications from Createx Online
                                            School
                                        </p>
                                    </div>
                                    <button className="send-btn">Send message</button>
                                </div>
                            </div>
                        </div>
                    </div>
                </section>
            </main>

            <footer className="footer">
                <div className="footer-container">
                    <div className="footer-col-1">
                        <img src={photos.footerLogo} alt="" className="footer-logo" />
                        <p className="footer-desc">
                            Createx Online School is a leader in online studying. We have lots of
                            courses and programs from the main market experts. We provide relevant
                            approaches to online learning, internships and employment in the largest
                            companies in the country.
                        </p>
                        <div className="footer-socials">
                            <img src={photos.fbIcon} alt="" className="soc-icon" />
                            <img src={photos.twIcon} alt="" className="soc-icon" />
                            <img src={photos.ytIcon} alt="" className="soc-icon" />
                            <img src={photos.tgIcon} alt="" className="soc-icon" />
                            <img src={photos.igIcon} alt="" className="soc-icon" />
                            <img src={photos.inIcon} alt="" className="soc-icon" />
                        </div>
                    </div>

                    <div className="footer-col">
                        <p className="footer-title">SITE MAP</p>
                        <div className="footer-links-block">
                            <Link to="/about" className="footer-link">
                                About Us
                            </Link>
                            <Link to="/courses" className="footer-link">
                                Courses
                            </Link>
                            <Link to="/events" className="footer-link">
                                Events
                            </Link>
                            <Link to="/blog" className="footer-link">
                                Blog
                            </Link>
                            <Link to="/contacts" className="footer-link">
                                Contacts
                            </Link>
                        </div>
                    </div>

                    <div className="footer-col">
                        <p className="footer-title">COURSES</p>
                        <div className="footer-links-block">
                            <Link to="/courses" className="footer-link">
                                Marketing
                            </Link>
                            <Link to="/courses" className="footer-link">
                                Management
                            </Link>
                            <Link to="/courses" className="footer-link">
                                HR & Recruiting
                            </Link>
                            <Link to="/courses" className="footer-link">
                                Design
                            </Link>
                            <Link to="/courses" className="footer-link">
                                Development
                            </Link>
                        </div>
                    </div>

                    <div className="footer-col">
                        <p className="footer-title">CONTACT US</p>
                        <div className="footer-contact-block">
                            <div className="footer-contact">
                                <img src={photos.phoneIco} alt="" className="contact-icon" />
                                <p className="contact-text">(405) 555-0128</p>
                            </div>
                            <div className="footer-contact">
                                <img src={photos.mailIco} alt="" className="contact-icon" />
                                <p className="contact-text">hello@createx.com</p>
                            </div>
                        </div>
                    </div>

                    <div className="footer-col-long">
                        <div className="footer-long-inner">
                            <p className="footer-title">SIGN UP TO OUR NEWSLETTER</p>
                            <div className="footer-form">
                                <input
                                    type="text"
                                    className="footer-input"
                                    placeholder="Email address"
                                />
                                <img src={photos.arrowRight} alt="" className="footer-input-arrow" />
                            </div>
                            <p className="footer-note">
                                *Subscribe to our newsletter to receive communications and early
                                updates from Createx SEO Agency.
                            </p>
                        </div>
                    </div>
                </div>

                <div className="footer-bottom">
                    <div className="footer-bottom-container">
                        <p className="footer-copy">
                            © All rights reserved. Made with
                            <span className="heart">
                                <img src={photos.heartFot} alt="" />
                            </span>
                            by Createx Studio
                        </p>
                        <div className="footer-up">
                            <p className="up-text">GO TO TOP</p>
                        </div>
                    </div>
                </div>
            </footer>
        </>
    );
}

export default Contacts;
