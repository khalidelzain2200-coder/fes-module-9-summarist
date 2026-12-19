import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import { AiFillFileText } from "react-icons/ai";
import { RiPlantFill } from "react-icons/ri";
import { FaHandshake } from "react-icons/fa";
import { IoChevronDown, IoClose } from "react-icons/io5";
import { RootState } from "../redux/store";
import { openAuthModal, upgradePlan } from "../redux/authSlice";
import { Footer } from "../components/Footer";

type SelectedPlan = "yearly" | "monthly";

const FAQ_ITEMS = [
  {
    question: "How does the free 7-day trial work?",
    answer:
      "Begin your complimentary 7-day trial with a Summarist annual membership. You are under no obligation to continue your subscription, and you will only be billed when the trial period expires. With Premium access, you can learn at your own pace and as frequently as you desire, and you may terminate your subscription prior to the conclusion of the 7-day free trial.",
  },
  {
    question:
      "Can I switch subscriptions from monthly to yearly, or yearly to monthly?",
    answer:
      "While an annual plan is active, it is not feasible to switch to a monthly plan. However, once the current month ends, transitioning from a monthly plan to an annual plan is an option.",
  },
  {
    question: "What's included in the Premium plan?",
    answer:
      "Premium membership provides you with the ultimate Summarist experience, including unrestricted entry to many best-selling books, high-quality audio, the ability to download titles for offline reading, and the option to send your reads to your Kindle.",
  },
  {
    question: "Can I cancel during my trial or subscription?",
    answer:
      "You will not be charged if you cancel your trial before its conclusion. While you will not have complete access to the entire Summarist library, you can still expand your knowledge with one curated book per day.",
  },
];

export const ChoosePlanPage: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const user = useSelector((state: RootState) => state.auth.user);

  const [selectedPlan, setSelectedPlan] = useState<SelectedPlan>("yearly");
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [showCheckoutModal, setShowCheckoutModal] = useState(false);

  const handleStartPlan = () => {
    if (!user) {
      dispatch(openAuthModal("login"));
      return;
    }
    setShowCheckoutModal(true);
  };

  const handleConfirmUpgrade = () => {
    dispatch(
      upgradePlan(selectedPlan === "yearly" ? "premium-plus" : "premium")
    );
    setShowCheckoutModal(false);
    navigate("/for-you");
  };

  return (
    <div className="plan">
      <div className="plan__header--wrapper">
        <div className="plan__header">
          <div className="plan__title">
            Get unlimited access to many amazing books to read
          </div>
          <div className="plan__sub--title">
            Turn ordinary moments into amazing learning opportunities
          </div>
          <figure className="plan__img--mask">
            <img src="./assets/pricing-top.png" alt="pricing illustration" />
          </figure>
        </div>
      </div>

      <div className="row">
        <div className="container">
          <div className="plan__features--wrapper">
            <div className="plan__features">
              <figure className="plan__features--icon">
                <AiFillFileText size={54} />
              </figure>
              <div className="plan__features--text">
                <b>Key ideas in few min</b> with many books to read
              </div>
            </div>
            <div className="plan__features">
              <figure className="plan__features--icon">
                <RiPlantFill size={54} />
              </figure>
              <div className="plan__features--text">
                <b>3 million</b> people growing with Summarist everyday
              </div>
            </div>
            <div className="plan__features">
              <figure className="plan__features--icon">
                <FaHandshake size={54} />
              </figure>
              <div className="plan__features--text">
                <b>Precise recommendations</b> collections curated by experts
              </div>
            </div>
          </div>

          <div className="section__title">Choose the plan that fits you</div>

          <div
            className={`plan__card ${
              selectedPlan === "yearly" ? "plan__card--active" : ""
            }`}
            onClick={() => setSelectedPlan("yearly")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") setSelectedPlan("yearly");
            }}
          >
            <div className="plan__card--circle">
              {selectedPlan === "yearly" && <div className="plan__card--dot" />}
            </div>
            <div className="plan__card--content">
              <div className="plan__card--title">Premium Plus Yearly</div>
              <div className="plan__card--price">$99.99/year</div>
              <div className="plan__card--text">7-day free trial included</div>
            </div>
          </div>

          <div className="plan__card--separator">
            <div className="plan__separator">or</div>
          </div>

          <div
            className={`plan__card ${
              selectedPlan === "monthly" ? "plan__card--active" : ""
            }`}
            onClick={() => setSelectedPlan("monthly")}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ")
                setSelectedPlan("monthly");
            }}
          >
            <div className="plan__card--circle">
              {selectedPlan === "monthly" && (
                <div className="plan__card--dot" />
              )}
            </div>
            <div className="plan__card--content">
              <div className="plan__card--title">Premium Monthly</div>
              <div className="plan__card--price">$9.99/month</div>
              <div className="plan__card--text">No trial included</div>
            </div>
          </div>

          <div className="plan__card--cta">
            <span className="btn--wrapper">
              <button
                type="button"
                className="btn plan__cta--btn"
                onClick={handleStartPlan}
              >
                {selectedPlan === "yearly"
                  ? "Start your free 7-day trial"
                  : "Start your first month"}
              </button>
            </span>
            <div className="plan__disclaimer">
              {selectedPlan === "yearly"
                ? "Cancel your trial at any time before it ends, and you won't be charged."
                : "30-day money back guarantee, no questions asked."}
            </div>
          </div>

          <div className="faq__wrapper">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div key={item.question} className="accordion__card">
                  <button
                    type="button"
                    className="accordion__header"
                    onClick={() => setOpenFaq(isOpen ? null : idx)}
                    aria-expanded={isOpen}
                  >
                    <span className="accordion__title">{item.question}</span>
                    <IoChevronDown
                      size={22}
                      className={`accordion__icon ${
                        isOpen ? "accordion__icon--rotate" : ""
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="accordion__body">{item.answer}</div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <Footer />

      {showCheckoutModal && (
        <div
          className="auth__overlay"
          onClick={() => setShowCheckoutModal(false)}
          role="dialog"
          aria-modal="true"
          aria-label="Demo checkout confirmation"
        >
          <div className="auth__modal" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="auth__close--btn"
              onClick={() => setShowCheckoutModal(false)}
              aria-label="Close checkout modal"
            >
              <IoClose size={28} />
            </button>
            <div className="auth__content">
              <h2 className="auth__title">Confirm Test Subscription</h2>
              <p className="checkout__desc">
                You are upgrading <b>{user?.email}</b> to{" "}
                <b>
                  {selectedPlan === "yearly"
                    ? "Premium Plus Yearly ($99.99/year — 7-day free trial)"
                    : "Premium Monthly ($9.99/month)"}
                </b>
                .
              </p>
              <p className="checkout__note">
                Test mode: no real card or payment is charged. Your account will
                immediately unlock all Premium books and audio summaries.
              </p>
              <button
                type="button"
                className="btn auth__submit--btn"
                onClick={handleConfirmUpgrade}
              >
                Confirm &amp; Upgrade
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
