import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import {
  AiOutlineHome,
  AiOutlineSearch,
} from "react-icons/ai";
import { BsBookmark } from "react-icons/bs";
import { RiBallPenLine } from "react-icons/ri";
import { FiSettings, FiHelpCircle, FiLogOut, FiLogIn } from "react-icons/fi";
import { RootState } from "../redux/store";
import { logoutUser, openAuthModal } from "../redux/authSlice";
import { FontSizeOption, setFontSize } from "../redux/playerSlice";

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const FONT_OPTIONS: { id: FontSizeOption; size: number }[] = [
  { id: "small", size: 16 },
  { id: "medium", size: 20 },
  { id: "large", size: 24 },
  { id: "xlarge", size: 28 },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();
  const dispatch = useDispatch();
  const user = useSelector((state: RootState) => state.auth.user);
  const fontSize = useSelector((state: RootState) => state.player.fontSize);

  const isPlayerPage = location.pathname.startsWith("/player/");

  const handleAuthClick = () => {
    if (user) {
      dispatch(logoutUser());
    } else {
      dispatch(openAuthModal("login"));
    }
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          className="sidebar__overlay"
          onClick={onClose}
          aria-hidden="true"
        />
      )}
      <aside className={`sidebar ${isOpen ? "sidebar--open" : ""}`}>
        <div className="sidebar__logo">
          <Link to="/for-you" onClick={onClose}>
            <img src="./assets/logo.png" alt="Summarist logo" />
          </Link>
        </div>

        <div
          className={`sidebar__wrapper ${
            isPlayerPage ? "sidebar__wrapper--player" : ""
          }`}
        >
          <div className="sidebar__top">
            <Link
              to="/for-you"
              className="sidebar__link--wrapper"
              onClick={onClose}
            >
              <div
                className={`sidebar__link--line ${
                  location.pathname === "/for-you" ? "active--tab" : ""
                }`}
              />
              <div className="sidebar__icon--wrapper">
                <AiOutlineHome size={22} />
              </div>
              <div className="sidebar__link--text">For you</div>
            </Link>

            <Link
              to="/library"
              className="sidebar__link--wrapper"
              onClick={onClose}
            >
              <div
                className={`sidebar__link--line ${
                  location.pathname === "/library" ? "active--tab" : ""
                }`}
              />
              <div className="sidebar__icon--wrapper">
                <BsBookmark size={20} />
              </div>
              <div className="sidebar__link--text">My Library</div>
            </Link>

            <div className="sidebar__link--wrapper sidebar__link--not-allowed">
              <div className="sidebar__link--line" />
              <div className="sidebar__icon--wrapper">
                <RiBallPenLine size={22} />
              </div>
              <div className="sidebar__link--text">Highlights</div>
            </div>

            <div className="sidebar__link--wrapper sidebar__link--not-allowed">
              <div className="sidebar__link--line" />
              <div className="sidebar__icon--wrapper">
                <AiOutlineSearch size={22} />
              </div>
              <div className="sidebar__link--text">Search</div>
            </div>

            {isPlayerPage && (
              <div className="sidebar__font--wrapper" aria-label="Text size">
                {FONT_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    className={`sidebar__font--btn ${
                      fontSize === opt.id ? "sidebar__font--active" : ""
                    }`}
                    style={{ fontSize: `${opt.size}px` }}
                    onClick={() => dispatch(setFontSize(opt.id))}
                    aria-label={`Set font size ${opt.id}`}
                  >
                    Aa
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="sidebar__bottom">
            <Link
              to="/settings"
              className="sidebar__link--wrapper"
              onClick={onClose}
            >
              <div
                className={`sidebar__link--line ${
                  location.pathname === "/settings" ? "active--tab" : ""
                }`}
              />
              <div className="sidebar__icon--wrapper">
                <FiSettings size={21} />
              </div>
              <div className="sidebar__link--text">Settings</div>
            </Link>

            <div className="sidebar__link--wrapper sidebar__link--not-allowed">
              <div className="sidebar__link--line" />
              <div className="sidebar__icon--wrapper">
                <FiHelpCircle size={21} />
              </div>
              <div className="sidebar__link--text">Help &amp; Support</div>
            </div>

            <button
              type="button"
              className="sidebar__link--wrapper sidebar__auth--btn"
              onClick={handleAuthClick}
            >
              <div className="sidebar__link--line" />
              <div className="sidebar__icon--wrapper">
                {user ? <FiLogOut size={21} /> : <FiLogIn size={21} />}
              </div>
              <div className="sidebar__link--text">
                {user ? "Logout" : "Login"}
              </div>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};
