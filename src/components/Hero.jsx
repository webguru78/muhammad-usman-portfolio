import React from "react";

const Hero = () => {
  return (
    <div>
      <div
        id="page-header"
        className="ph-full ph-full-m ph-cap-xxxlg ph-image-parallax ph-caption-parallax"
      >
        <div className="page-header-inner tt-wrap">
          <div className="ph-caption">
            <div className="ph-caption-inner">
              <h2 className="ph-caption-subtitle">MUHAMMAD USMAN</h2>

              <h1 className="ph-caption-title">
                Not Just Websites
                <br />
                I Build <span className="text-main">Experiences</span>
                <br />
                You'll Remember
              </h1>
            </div>
          </div>
        </div>

        {/* Page Header Mask */}
        <div className="page-header-inner ph-mask">
          <div className="ph-mask-inner tt-wrap">
            <div className="ph-caption">
              <div className="ph-caption-inner">
                <h2 className="ph-caption-subtitle">Muhammad Usman</h2>

                <h1 className="ph-caption-title">
                  I'm a Frontend Developer
                  <br />
                  Crafting Smooth
                  <br />
                  Digital Experiences
                </h1>
              </div>
            </div>
          </div>
        </div>

        {/* Social Icons */}
        <div className="ph-social">
          <ul>
            <li>
              <a
                href="https://www.facebook.com/themetorium"
                className="tt-magnetic-item"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-facebook-f"></i>
              </a>
            </li>

            <li>
              <a
                href="https://dribbble.com/Themetorium"
                className="tt-magnetic-item"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-dribbble"></i>
              </a>
            </li>

            <li>
              <a
                href="https://www.behance.net/Themetorium"
                className="tt-magnetic-item"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-behance"></i>
              </a>
            </li>

            <li>
              <a
                href="https://www.youtube.com/"
                className="tt-magnetic-item"
                target="_blank"
                rel="noopener noreferrer"
              >
                <i className="fa-brands fa-youtube"></i>
              </a>
            </li>
          </ul>
        </div>

        {/* Scroll Down */}
        <div className="tt-scroll-down">
          <a
            href="#tt-page-content"
            className="tt-scroll-down-inner tt-magnetic-item"
            data-offset="0"
          >
            <div className="tt-scrd-icon" />

            <svg viewBox="0 0 500 500">
              <defs>
                <path
                  id="textcircle"
                  d="M50,250c0-110.5,89.5-200,200-200s200,89.5,200,200s-89.5,200-200,200S50,360.5,50,250"
                />
              </defs>

              <text dy="30">
                <textPath xlinkHref="#textcircle">
                  Scroll to Explore - Scroll to Explore -
                </textPath>
              </text>
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
};

export default Hero;