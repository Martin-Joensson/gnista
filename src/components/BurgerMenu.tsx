import { useState, useEffect, useRef } from "react";
import { NavLinks } from "./NavLinks";

export const BurgerMenu = () => {
  const [isOpen, setIsOpen] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  // Handle body scrolling, keyboard events and focus
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    // Move focus into the drawer
    const firstFocusable =
      menuRef.current?.querySelector<HTMLElement>("button, a[href]");

    firstFocusable?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsOpen(false);
      }

      // Trap keyboard focus inside the drawer
      if (event.key === "Tab") {
        const focusableElements =
          menuRef.current?.querySelectorAll<HTMLElement>(
            'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
          );

        if (!focusableElements?.length) return;

        const first = focusableElements[0];
        const last = focusableElements[focusableElements.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener("keydown", handleKeyDown);

      // Return focus to the burger button
      triggerRef.current?.focus();
    };
  }, [isOpen]);

  const closeMenu = () => {
    setIsOpen(false);
  };

  return (
    <>
      {/* Burger button */}
      <button
        ref={triggerRef}
        onClick={() => setIsOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={isOpen}
        aria-controls="mobile-navigation"
        className="p-2 text-pop"
      >
        <svg
          viewBox="0 0 24 24"
          className="w-8 h-8"
          fill="none"
          stroke="currentColor"
          strokeWidth="5"
          strokeLinecap="round"
          aria-hidden="true"
        >
          <path d="M3 6h18M3 12h18M3 18h18" />
        </svg>
      </button>

      {/* Overlay */}
      <div
        aria-hidden="true"
        onClick={closeMenu}
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity duration-300 ${
          isOpen ? "opacity-100" : "opacity-0 pointer-events-none"
        }`}
      />

      {/* Drawer */}
      <div
        ref={menuRef}
        id="mobile-navigation"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!isOpen}
        inert={!isOpen}
        className={`fixed top-0 right-0 z-50 h-dvh w-72  flex flex-col justify-end max-w-[85vw] bg-surface shadow-xl  py-10 px-12 transition-transform duration-300 ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <NavLinks
          className="flex flex-col gap-6"
          linkClassName="text-2xl text-text hover:text-pop"
          onNavigate={closeMenu}
        />
        <div className="flex justify-end mt-12">
          <button
            onClick={closeMenu}
            aria-label="Close navigation menu"
            className="text-pop text-3xl"
          >
            <svg
              viewBox="0 0 40 40"
              className="h-9 w-9 rotate-45 hover:cursor-pointer"
              xmlns="http://www.w3.org/2000/svg"
              aria-hidden="true"
            >
              <rect
                x="14"
                y="2"
                width="12"
                height="36"
                rx="6"
                fill="currentColor"
              />

              <rect
                x="2"
                y="14"
                width="36"
                height="12"
                rx="6"
                fill="currentColor"
              />
            </svg>
          </button>
        </div>
      </div>
    </>
  );
};
