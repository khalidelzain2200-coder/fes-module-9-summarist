import React from "react";

export const Footer: React.FC = () => {
  return (
    <section id="footer">
      <div className="container">
        <div className="row">
          <div className="footer__top--wrapper">
            <div className="footer__block">
              <div className="footer__link--title">Actions</div>
              <div>
                <div className="footer__link--wrapper">
                  <span className="footer__link">Summarist Magazine</span>
                </div>
                <div className="footer__link--wrapper">
                  <span className="footer__link">Cancel Subscription</span>
                </div>
                <div className="footer__link--wrapper">
                  <span className="footer__link">Help</span>
                </div>
                <div className="footer__link--wrapper">
                  <span className="footer__link">Contact us</span>
                </div>
              </div>
            </div>
            <div className="footer__block">
              <div className="footer__link--title">Useful Links</div>
              <div>
                <div className="footer__link--wrapper">
                  <span className="footer__link">Pricing</span>
                </div>
                <div className="footer__link--wrapper">
                  <span className="footer__link">Summarist Business</span>
                </div>
                <div className="footer__link--wrapper">
                  <span className="footer__link">Gift Cards</span>
                </div>
                <div className="footer__link--wrapper">
                  <span className="footer__link">Authors &amp; Publishers</span>
                </div>
              </div>
            </div>
            <div className="footer__block">
              <div className="footer__link--title">Company</div>
              <div>
                <div className="footer__link--wrapper">
                  <span className="footer__link">About</span>
                </div>
                <div className="footer__link--wrapper">
                  <span className="footer__link">Careers</span>
                </div>
                <div className="footer__link--wrapper">
                  <span className="footer__link">Partners</span>
                </div>
                <div className="footer__link--wrapper">
                  <span className="footer__link">Code of Conduct</span>
                </div>
              </div>
            </div>
            <div className="footer__block">
              <div className="footer__link--title">Other</div>
              <div>
                <div className="footer__link--wrapper">
                  <span className="footer__link">Sitemap</span>
                </div>
                <div className="footer__link--wrapper">
                  <span className="footer__link">Legal Notice</span>
                </div>
                <div className="footer__link--wrapper">
                  <span className="footer__link">Terms of Service</span>
                </div>
                <div className="footer__link--wrapper">
                  <span className="footer__link">Privacy Policies</span>
                </div>
              </div>
            </div>
          </div>
          <div className="footer__copyright--wrapper">
            <div className="footer__copyright">
              Copyright &copy; 2023 Summarist.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
