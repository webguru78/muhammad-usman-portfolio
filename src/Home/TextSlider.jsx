import React from "react";

const TextSlider = () => {
  return (
    <div>
      <div className="tt-section">
        <div className="tt-section-inner">
          {/* First Scrolling Text */}
          <div
            className="tt-scrolling-text scrt-color-reverse"
            data-scroll-speed="6"
            data-change-direction="true"
          >
            <div className="tt-scrt-inner">
              <div className="tt-scrt-content">
                Passionate About Clean Code
                <span className="tt-scrt-separator">
                  <i className="fa-regular fa-face-smile"></i>
                </span>
              </div>
            </div>
          </div>

          {/* Second Scrolling Text */}
          <div
            className="tt-scrolling-text"
            data-scroll-speed="6"
            data-change-direction="true"
            data-opposite-direction="true"
          >
            <div className="tt-scrt-inner">
              <div className="tt-scrt-content">
                Modern Web Experiences
                <span className="tt-scrt-separator">
                  <i className="fa-regular fa-face-smile"></i>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TextSlider;