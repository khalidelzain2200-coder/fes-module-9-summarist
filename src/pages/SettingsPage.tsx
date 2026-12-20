import React, { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { RootState } from "../redux/store";
import {
  openAuthModal,
  SubscriptionPlan,
  upgradePlan,
} from "../redux/authSlice";
import { Skeleton } from "../components/Skeleton";

const PLAN_LABELS: Record<SubscriptionPlan, string> = {
  basic: "Basic",
  premium: "Premium",
  "premium-plus": "Premium Plus",
};

export const SettingsPage: React.FC = () => {
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const location = useLocation();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [checkoutMessage, setCheckoutMessage] = useState<string | null>(null);

  // Stripe sends the user back here after a successful checkout
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const checkout = params.get("checkout");
    const plan = params.get("plan");

    if (
      checkout === "success" &&
      (plan === "premium" || plan === "premium-plus")
    ) {
      if (user) {
        dispatch(upgradePlan(plan));
      }
      setCheckoutMessage(
        plan === "premium-plus"
          ? "Success! Your Premium Plus Yearly subscription (7-day free trial) is now active."
          : "Success! Your Premium Monthly subscription is now active."
      );
      // Remove the query string from the URL
      navigate("/settings", { replace: true });
    }
  }, [location.search, user, dispatch, navigate]);

  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 200);
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="row">
      <div className="container">
        <div className="section__title page__title">Settings</div>

        {checkoutMessage && (
          <div className="settings__checkout--success" role="status">
            {checkoutMessage}
          </div>
        )}

        {loading ? (
          <div className="settings__skeleton">
            <Skeleton width={220} height={24} />
            <Skeleton width={140} height={18} />
            <Skeleton width={180} height={40} />
            <Skeleton width={120} height={24} style={{ marginTop: 24 }} />
            <Skeleton width={220} height={18} />
          </div>
        ) : !user ? (
          <div className="settings__login--wrapper">
            <img
              src="./assets/login.png"
              alt="Login illustration"
              className="settings__login--img"
            />
            <div className="settings__login--text">
              Log in to your account to see your details.
            </div>
            <button
              type="button"
              className="btn settings__login--btn"
              onClick={() => dispatch(openAuthModal("login"))}
            >
              Login
            </button>
          </div>
        ) : (
          <div>
            <div className="setting__content">
              <div className="settings__sub--title">Your Subscription plan</div>
              <div className="settings__text">{PLAN_LABELS[user.plan]}</div>
              {user.plan === "basic" && (
                <Link to="/choose-plan" className="btn settings__upgrade--btn">
                  Upgrade to Premium
                </Link>
              )}
            </div>

            <div className="setting__content">
              <div className="settings__sub--title">Email</div>
              <div className="settings__text">{user.email}</div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
