import React, { Suspense } from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { Toaster } from "react-hot-toast";
import RouteEffects from "./RouteEffects";

const Layout: React.FC = () => {
  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:bg-sheet focus:px-4 focus:py-2 focus:text-ink"
      >
        Skip to content
      </a>
      <Navbar />
      <RouteEffects />
      <main
        id="main"
        tabIndex={-1}
        className="mx-auto w-full max-w-[80rem] flex-grow px-4 py-6 focus:outline-none sm:px-6 md:py-8"
      >
        {/* Pages load on first visit; the band and footer stay put meanwhile. */}
        <Suspense fallback={<div className="min-h-[60vh]" aria-busy="true" />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <Toaster
        position="bottom-center"
        toastOptions={{
          duration: 4000,
          style: {
            background: "var(--toaster-bg)",
            color: "var(--toaster-color)",
            borderRadius: "0",
            border: "1px solid rgb(var(--rule))",
            fontFamily: '"Archivo Variable", sans-serif',
            boxShadow: "0 6px 20px -8px rgba(0, 0, 0, 0.35)",
          },
          success: {
            iconTheme: {
              primary: "rgb(var(--press))",
              secondary: "rgb(var(--press-on))",
            },
          },
          error: {
            iconTheme: {
              primary: "rgb(var(--danger))",
              secondary: "rgb(var(--paper))",
            },
          },
        }}
      />
    </div>
  );
};

export default Layout;
