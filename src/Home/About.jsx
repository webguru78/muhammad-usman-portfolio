import React from 'react'

export const About = () => {
  return (
    <div>
          <div id="tt-page-content">
          <div
            className="tt-section no-padding-bottom padding-bottom-xlg-40"
            id="about"
          >
            <div className="tt-section-inner tt-wrap">
              <div className="tt-row tt-lg-row-reverse">
                <div className="tt-col-lg-6 margin-bottom-20">
                  <div className="tt-video ttv-portrait ttv-grayscale">
                    <video
                      playsInline
                      muted
                      autoPlay
                      loop
                      preload="metadata"
                      poster="assets/img/usman.jpg"
                      className="tt-anim-zoomin"
                    >
                      <source
                        src="assets/vids/placeholder.mp4"
                        data-src="assets/vids/1200/video-3-1200.mp4"
                        type="video/mp4"
                      />
                      <source
                        src="assets/vids/placeholder.webm"
                        data-src="assets/vids/1200/video-3-1200.webm"
                        type="video/webm"
                      />
                    </video>
                  </div>
                </div>

                <div className="tt-col-lg-1"></div>

                <div className="tt-col-lg-5">
                  <h2 className="tt-font-alter tt-anim-fadeinup">
                    Glad you're here!
                  </h2>
                  <div className="text-lg tt-anim-fadeinup">
                    <p>
                      I'm Muhammad Usman, a passionate Full-Stack Developer who
                      doesn't just build websites… I create digital experiences
                      that feel alive.
                    </p>

                    <p>
                      For me, great development is more than just code—it's
                      about crafting smooth, fast, and user-focused interfaces
                      that people actually enjoy using.
                    </p>

                    <p>
                      With expertise in HTML, CSS, Bootstrap 5, JavaScript,
                      React JS, GSAP, and Lenis, I turn ideas into modern,
                      interactive, and impactful web solutions. Let's build
                      something unforgettable together.
                    </p>

                    <div
                      className="tt-big-round-ptn margin-top-20 margin-left-xlg-10-p"
                    >
                      <a
                        href="#portfolio"
                        className="tt-big-round-ptn-holder tt-magnetic-item"
                      >
                        <div className="tt-big-round-ptn-inner">
                          Explore<br />
                          My Work
                        </div>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="tt-section no-padding-bottom padding-bottom-xlg-80">
            <div className="tt-section-inner tt-wrap" id="services">
              <div className="tt-row">
                <div className="tt-col-xl-8">
                  <div className="tt-heading tt-heading-xxxlg">
                    <h3 className="tt-heading-subtitle tt-text-reveal">
                      What I Do
                    </h3>
                    <h2 className="tt-heading-title tt-text-reveal">Services</h2>
                  </div>

                  <div
                    className="tt-text-uppercase max-width-400 margin-left-xlg-10-p text-pretty tt-text-reveal"
                  >
                    Building powerful web interfaces that elevate your brand and
                    create meaningful user experiences.
                  </div>
                </div>

                <div className="tt-col-xl-4 tt-align-self-end margin-top-40">
                  <div
                    className="tt-big-arrow tt-ba-angle-bottom-left tt-anim-fadeinup"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                      <path
                        d="M13.025 1l-2.847 2.828 6.176 6.176h-16.354v3.992h16.354l-6.176 6.176 2.847 2.828 10.975-11z"
                      ></path>
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="tt-section">
            <div className="tt-section-inner">
              <div
                className="tt-horizontal-accordion tt-hac-alter-hover tt-anim-fadeinup"
              >
                <div className="tt-hac-item cursor-alter">
                  <div className="tt-hac-item-count"></div>
                  <div className="tt-hac-item-inner">
                    <div className="tt-hac-item-content">
                      <div className="tt-haci-content-top">
                        <h2 className="tt-haci-title">
                          SEO<br />
                          Optimization
                        </h2>
                        <div className="tt-haci-description">
                          Improving website visibility on search engines through
                          technical SEO, keyword optimization, and performance
                          enhancements to drive organic traffic and boost online
                          presence.
                        </div>
                      </div>
                      <div className="tt-haci-content-bottom">
                        <a
                          href="#services"
                          className="tt-btn tt-btn-outline tt-magnetic-item"
                        >
                          <span data-hover="Read More">Read More</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="tt-hac-item cursor-alter">
                  <div className="tt-hac-item-count"></div>
                  <div className="tt-hac-item-inner">
                    <div className="tt-hac-item-content">
                      <div className="tt-haci-content-top">
                        <h2 className="tt-haci-title">
                          Graphic<br />
                          Design
                        </h2>
                        <div className="tt-haci-description">
                          Creating visually striking designs including logos,
                          banners, and marketing visuals that communicate brand
                          identity and capture audience attention effectively.
                        </div>
                      </div>
                      <div className="tt-haci-content-bottom">
                        <a
                          href="#services"
                          className="tt-btn tt-btn-outline tt-magnetic-item"
                        >
                          <span data-hover="Read More">Read More</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="tt-hac-item cursor-alter">
                  <div className="tt-hac-item-count"></div>
                  <div className="tt-hac-item-inner">
                    <div className="tt-hac-item-content">
                      <div className="tt-haci-content-top">
                        <h2 className="tt-haci-title">
                          WordPress<br />
                          Development
                        </h2>
                        <div className="tt-haci-description">
                          Building dynamic and responsive WordPress websites
                          with custom themes, plugins, and optimized performance
                          for business growth and easy content management.
                        </div>
                      </div>
                      <div className="tt-haci-content-bottom">
                        <a
                          href="#services"
                          className="tt-btn tt-btn-outline tt-magnetic-item"
                        >
                          <span data-hover="Read More">Read More</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="tt-hac-item cursor-alter">
                  <div className="tt-hac-item-count"></div>
                  <div className="tt-hac-item-inner">
                    <div className="tt-hac-item-content">
                      <div className="tt-haci-content-top">
                        <h2 className="tt-haci-title">
                          Full Stack<br />
                          Development
                        </h2>
                        <div className="tt-haci-description">
                          Developing complete web applications using modern
                          frontend and backend technologies. From UI to
                          database, I build scalable and high-performance
                          digital solutions.
                        </div>
                      </div>
                      <div className="tt-haci-content-bottom">
                        <a
                          href="#services"
                          className="tt-btn tt-btn-outline tt-magnetic-item"
                        >
                          <span data-hover="Read More">Read More</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="tt-section no-padding-bottom">
            <div className="tt-section-inner" id="skills">
              <div className="tt-heading tt-heading-xxlg tt-heading-center">
                <h3 className="tt-heading-subtitle tt-text-reveal">SKILLS</h3>
                <h2 className="tt-heading-title tt-text-reveal">
                  These are the tools <br />
                  I use to turn ideas into reality.
                </h2>
              </div>
            </div>
          </div>

          <div className="tt-section">
            <div className="tt-section-inner tt-wrap">
              <ul className="tt-logo-wall tt-lw-col-4 tt-anim-fadeinup">
                <li>
                  <div className="tt-logo-wall-item">
                    <div className="tt-lv-item-inner">
                      <i className="fab fa-html5 fa-4x" style={{ color: "#e34f26" }}></i>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="tt-logo-wall-item">
                    <div className="tt-lv-item-inner">
                      <i
                        className="fab fa-css3-alt fa-4x"
                        style={{ color: "#1572b6" }}
                      ></i>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="tt-logo-wall-item">
                    <div className="tt-lv-item-inner">
                      <i
                        className="fab fa-bootstrap fa-4x"
                        style={{ color: "#7952b3" }}
                      ></i>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="tt-logo-wall-item">
                    <div className="tt-lv-item-inner">
                      <i className="fab fa-js fa-4x" style={{ color: "#f7df1e" }}></i>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="tt-logo-wall-item">
                    <div className="tt-lv-item-inner">
                      <i className="fab fa-react fa-4x" style={{ color: "#61dafb" }}></i>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="tt-logo-wall-item">
                    <div className="tt-lv-item-inner">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 100 100"
                        style={{ width: "80px" }}
                      >
                        <path
                          fill="#88ce02"
                          d="M50 0C22.4 0 0 22.4 0 50s22.4 50 50 50 50-22.4 50-50S77.6 0 50 0zm0 88C29 88 12 71 12 50S29 12 50 12s38 17 38 38-17 38-38 38z"
                        />
                        <path
                          fill="#88ce02"
                          d="M72 44H50v12h10c-1.5 5.5-6.5 9.5-12.5 9.5-7.5 0-13.5-6-13.5-13.5S40 38.5 47.5 38.5c3.5 0 6.5 1.5 9 3.5l8.5-8.5C60.5 29.5 54.5 27 47.5 27 33.5 27 22 38.5 22 52.5S33.5 78 47.5 78c13 0 23.5-9.5 24.5-22H72v-12z"
                        />
                      </svg>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="tt-logo-wall-item">
                    <div className="tt-lv-item-inner">
                      <span
                        style={{
                          fontFamily: "'Big Shoulders Display', sans-serif",
                          fontWeight: 900,
                          fontSize: "28px",
                          letterSpacing: "2px",
                        }}
                      >
                        LENIS
                      </span>
                    </div>
                  </div>
                </li>
                <li>
                  <div className="tt-logo-wall-item">
                    <div className="tt-lv-item-inner">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        style={{ width: "70px" }}
                      >
                        <path
                          fill="#007FFF"
                          d="M0 2.4v19.2C0 22.925 1.075 24 2.4 24h19.2c1.325 0 2.4-1.075 2.4-2.4V2.4C24 1.075 22.925 0 21.6 0H2.4C1.075 0 0 1.075 0 2.4zm18.356 16.666h-2.152l-2.004-4.881-2.004 4.881H9.982l3.414-8.086-3.414-8.087h2.152l2.004 4.881 2.004-4.881h2.152l-3.414 8.087 3.486 8.086z"
                        />
                      </svg>
                    </div>
                  </div>
                </li>
              </ul>
            </div>
          </div>

          <div className="tt-section padding-top-xlg-140 border-top">
            <div className="tt-section-inner tt-wrap" id="portfolio">
              <div className="tt-row">
                <div className="tt-col-xl-8">
                  <div className="tt-heading tt-heading-xxxlg">
                    <h3 className="tt-heading-subtitle tt-text-reveal">
                      Featured Work
                    </h3>
                    <h2 className="tt-heading-title tt-text-reveal">Projects</h2>
                  </div>

                  <div
                    className="tt-text-uppercase max-width-400 margin-left-xlg-10-p text-pretty tt-text-reveal"
                  >
                    Please explore my selected projects below. Click on each one
                    for an overview
                  </div>
                </div>

                <div className="tt-col-xl-4 tt-align-self-end margin-top-30">
                  <div className="tt-big-round-ptn tt-anim-fadeinup">
                    <a
                      href="#portfolio"
                      className="tt-big-round-ptn-holder tt-magnetic-item"
                    >
                      <div className="tt-big-round-ptn-inner">
                        All<br />
                        Projects
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="tt-section">
            <div className="tt-section-inner">
              <div
                className="tt-portfolio-compact-list pcl-caption-hover pcl-image-hover"
              >
                <div className="pcli-inner">
                  <a
                    href="https://blitzlysports.com"
                    target="_blank"
                    className="pcli-item tt-anim-fadeinup"
                    data-cursor="View<br>Project"
                  >
                    <div className="pcli-item-inner">
                      <div className="pcli-col pcli-col-image">
                        <div className="pcli-image">
                          <img
                            src="assets/img/blitzlylogo.jpg"
                            loading="lazy"
                            alt="Image"
                          />
                        </div>
                      </div>

                      <div className="pcli-col pcli-col-count">
                        <div className="pcli-count"></div>
                      </div>

                      <div className="pcli-col pcli-col-caption">
                        <div className="pcli-caption">
                          <h2 className="pcli-title">BLITZLY SPORTS</h2>
                          <div className="pcli-categories">
                            <div className="pcli-category">ECOMMERCE WEBSITE</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </a>

                  <a
                    href="https://puffin-sports.com/"
                    target="_blank"
                    className="pcli-item tt-anim-fadeinup"
                    data-cursor="View<br>Project"
                  >
                    <div className="pcli-item-inner">
                      <div className="pcli-col pcli-col-image">
                        <div className="pcli-image">
                          <img
                            src="assets/img/puffin.jpg"
                            loading="lazy"
                            alt="Image"
                          />
                        </div>
                      </div>

                      <div className="pcli-col pcli-col-count">
                        <div className="pcli-count"></div>
                      </div>

                      <div className="pcli-col pcli-col-caption">
                        <div className="pcli-caption">
                          <h2 className="pcli-title">PUFFIN SPORTS</h2>
                          <div className="pcli-categories">
                            <div className="pcli-category">ECOMMERCE WEBSITE</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </a>

                  <a
                    href="https://spiceandnutsmart.store/"
                    target="_blank"
                    className="pcli-item tt-anim-fadeinup"
                    data-cursor="View<br>Project"
                  >
                    <div className="pcli-item-inner">
                      <div className="pcli-col pcli-col-image">
                        <div className="pcli-video">
                          <video
                            loop
                            muted
                            preload="metadata"
                            poster="assets/img/spice.png"
                          >
                            <source
                              src="assets/vids/placeholder.mp4"
                              data-src="assets/vids/800/video-4-800.mp4"
                              type="video/mp4"
                            />
                            <source
                              src="assets/vids/placeholder.webm"
                              data-src="assets/vids/800/video-4-800.webm"
                              type="video/webm"
                            />
                          </video>
                        </div>
                      </div>

                      <div className="pcli-col pcli-col-count">
                        <div className="pcli-count"></div>
                      </div>

                      <div className="pcli-col pcli-col-caption">
                        <div className="pcli-caption">
                          <h2 className="pcli-title">SPICE&NUTSMART</h2>
                          <div className="pcli-categories">
                            <div className="pcli-category">ECOMMERCE WEBSITE</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </a>

                  <a
                    href="https://mfalconsa.com/"
                    target="_blank"
                    className="pcli-item tt-anim-fadeinup"
                    data-cursor="View<br>Project"
                  >
                    <div className="pcli-item-inner">
                      <div className="pcli-col pcli-col-image">
                        <div className="pcli-image">
                          <img
                            src="assets/img/mfc.png"
                            loading="lazy"
                            alt="Image"
                          />
                        </div>
                      </div>

                      <div className="pcli-col pcli-col-count">
                        <div className="pcli-count"></div>
                      </div>

                      <div className="pcli-col pcli-col-caption">
                        <div className="pcli-caption">
                          <h2 className="pcli-title">MOUNTAIN FALCON</h2>
                          <div className="pcli-categories">
                            <div className="pcli-category">
                              CONSTRUCTION WEBSITE
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </a>

                  <a
                    href="https://hybrasofttech.com/"
                    target="_blank"
                    className="pcli-item tt-anim-fadeinup"
                    data-cursor="View<br>Project"
                  >
                    <div className="pcli-item-inner">
                      <div className="pcli-col pcli-col-image">
                        <div className="pcli-image">
                          <img
                            src="assets/img/icon.png"
                            loading="lazy"
                            alt="Image"
                          />
                        </div>
                      </div>

                      <div className="pcli-col pcli-col-count">
                        <div className="pcli-count"></div>
                      </div>

                      <div className="pcli-col pcli-col-caption">
                        <div className="pcli-caption">
                          <h2 className="pcli-title">HYBRASOFT TECHNOLOGIES</h2>
                          <div className="pcli-categories">
                            <div className="pcli-category">
                              IT SOLUTIONS COMPANY
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="tt-section border-bottom">
            <div className="tt-section-inner tt-wrap">
              <div className="tt-sticker">
                <div className="tt-row">
                  <div className="tt-col-lg-4 margin-bottom-40">
                    <div className="tt-sticker-sticky tt-sticky-element">
                      <div className="tt-heading tt-heading-xxlg">
                        <h3 className="tt-heading-subtitle tt-text-reveal">
                          Testimonials
                        </h3>
                        <h2 className="tt-heading-title tt-text-reveal">
                          What<br />
                          They Say
                        </h2>
                        <p
                          className="max-width-500 tt-text-uppercase tt-text-reveal"
                        >
                          Genuine words from the people I've had the pleasure to
                          work with.
                        </p>
                      </div>

                      <a
                        href="#"
                        className="tt-btn tt-btn-outline tt-magnetic-item tt-anim-fadeinup"
                      >
                        <span data-hover="Read More">Read More</span>
                      </a>
                    </div>
                  </div>

                  <div className="tt-col-lg-8">
                    <div className="tt-sticker-scroller">
                      <div
                        className="tt-sticky-testimonials tt-stte-reversed-colors"
                      >
                        <div className="tt-stte-item">
                          <div className="tt-stte-card cursor-alter">
                            <div className="tt-stte-card-counter"></div>
                            <div className="tt-stte-card-caption">
                              <div className="tt-stte-text">
                                "One of the best template I've ever had. I love
                                it! It's fully customizable, well coded, fast
                                and responsive - fitting for all kind of
                                devices".
                              </div>
                              <div className="tt-stte-subtext">
                                <a
                                  href="https://themetorium.net/"
                                  className="tt-link"
                                  target="_blank"
                                  rel="noopener"
                                  >- Wironimo</a
                                >
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="tt-stte-item">
                          <div className="tt-stte-card cursor-alter">
                            <div className="tt-stte-card-counter"></div>
                            <div className="tt-stte-card-caption">
                              <div className="tt-stte-text">
                                "Brilliant template. Tons of options, many
                                concepts, design flexibility, code quality,
                                explanatory comments in each section for easy
                                styling".
                              </div>
                              <div className="tt-stte-subtext">- Gneto</div>
                            </div>
                          </div>
                        </div>

                        <div className="tt-stte-item">
                          <div className="tt-stte-card cursor-alter">
                            <div className="tt-stte-card-counter"></div>
                            <div className="tt-stte-card-caption">
                              <div className="tt-stte-text">
                                "Easy to customize, plenty of choices to display
                                your portfolio, fast loading times. Excellent
                                support".
                              </div>
                              <div className="tt-stte-subtext">
                                <a
                                  href="https://themetorium.net/"
                                  className="tt-link"
                                  target="_blank"
                                  rel="noopener"
                                  >- Brendak</a
                                >
                              </div>
                            </div>
                          </div>
                        </div>

                        <div className="tt-stte-item">
                          <div className="tt-stte-card cursor-alter">
                            <div className="tt-stte-card-counter"></div>
                            <div className="tt-stte-card-caption">
                              <div className="tt-stte-text">
                                "Very nice design and well organised and
                                commented code. Also good customer service".
                              </div>
                              <div className="tt-stte-subtext">- Gazzzzz</div>
                            </div>
                          </div>
                        </div>

                        <div className="tt-stte-item">
                          <div className="tt-stte-card cursor-alter">
                            <div className="tt-stte-card-counter"></div>
                            <div className="tt-stte-card-caption">
                              <div className="tt-stte-text">
                                "I founded a bug on Iphone and Ipad and the
                                author fixed very quickly. I appreciated his
                                efforts and his quickness in solving the
                                problem".
                              </div>
                              <div className="tt-stte-subtext">- Admanente</div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="tt-section padding-top-xlg-180 padding-bottom-xlg-120">
            <div className="tt-section-inner tt-wrap">
              <div className="tt-row margin-bottom-40">
                <div className="tt-col-xl-8">
                  <div className="tt-heading tt-heading-xxxlg no-margin">
                    <h3 className="tt-heading-subtitle tt-text-reveal">Contact</h3>
                    <h2 className="tt-heading-title tt-text-reveal">
                      Let's Work<br />
                      Together
                    </h2>
                  </div>
                </div>

                <div
                  className="tt-col-xl-4 tt-align-self-end tt-xl-column-reverse margin-top-40"
                >
                  <div
                    className="max-width-600 margin-bottom-10 tt-text-uppercase text-pretty tt-text-reveal"
                  >
                    Feeling good about a new project? Write me what's in your
                    mind<br />
                    and let's talk about it!
                  </div>

                  <div
                    className="tt-big-round-ptn margin-top-30 margin-bottom-xlg-80 tt-anim-fadeinup"
                  >
                    <a
                      href="#contact"
                      className="tt-big-round-ptn-holder tt-magnetic-item"
                    >
                      <div className="tt-big-round-ptn-inner">
                        Let's<br />
                        Connect!
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
    </div>
  )
}