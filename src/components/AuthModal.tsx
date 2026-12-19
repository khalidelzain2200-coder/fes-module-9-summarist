import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { FaUser } from "react-icons/fa";
import { IoClose } from "react-icons/io5";
import { RootState } from "../redux/store";
import {
  closeAuthModal,
  loginAsGuest,
  loginUser,
  registerUser,
  setModalMode,
} from "../redux/authSlice";

export const AuthModal: React.FC = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();
  const { isModalOpen, modalMode, error, user } = useSelector(
    (state: RootState) => state.auth
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [wasOpen, setWasOpen] = useState(false);

  useEffect(() => {
    if (isModalOpen) {
      setWasOpen(true);
    } else if (wasOpen && user) {
      setWasOpen(false);
      setEmail("");
      setPassword("");
      if (location.pathname === "/") {
        navigate("/for-you");
      }
    } else if (!isModalOpen) {
      setWasOpen(false);
    }
  }, [isModalOpen, user, wasOpen, location.pathname, navigate]);

  if (!isModalOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (modalMode === "login") {
      dispatch(loginUser({ email, password }));
    } else {
      dispatch(registerUser({ email, password }));
    }
  };

  const handleGuestLogin = () => {
    dispatch(loginAsGuest());
    if (location.pathname === "/") {
      navigate("/for-you");
    }
  };

  return (
    <div
      className="auth__overlay"
      onClick={() => dispatch(closeAuthModal())}
      role="dialog"
      aria-modal="true"
      aria-label="Authentication modal"
    >
      <div className="auth__modal" onClick={(e) => e.stopPropagation()}>
        <button
          className="auth__close--btn"
          onClick={() => dispatch(closeAuthModal())}
          aria-label="Close modal"
        >
          <IoClose size={28} />
        </button>

        <div className="auth__content">
          <h2 className="auth__title">
            {modalMode === "login"
              ? "Log in to Summarist"
              : "Sign up to Summarist"}
          </h2>

          {error && (
            <div className="auth__error" role="alert">
              {error}
            </div>
          )}

          {modalMode === "login" && (
            <>
              <button
                type="button"
                className="btn auth__guest--btn"
                onClick={handleGuestLogin}
              >
                <span className="auth__btn--icon">
                  <FaUser size={18} />
                </span>
                <span>Login as a Guest</span>
              </button>

              <div className="auth__separator">
                <span className="auth__separator--text">or</span>
              </div>
            </>
          )}

          <form className="auth__form" onSubmit={handleSubmit} noValidate>
            <input
              className="auth__input"
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              autoComplete="email"
            />
            <input
              className="auth__input"
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete={
                modalMode === "login" ? "current-password" : "new-password"
              }
            />
            <button type="submit" className="btn auth__submit--btn">
              {modalMode === "login" ? "Login" : "Sign up"}
            </button>
          </form>
        </div>

        <button
          type="button"
          className="auth__switch--btn"
          onClick={() =>
            dispatch(
              setModalMode(modalMode === "login" ? "signup" : "login")
            )
          }
        >
          {modalMode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}
        </button>
      </div>
    </div>
  );
};
