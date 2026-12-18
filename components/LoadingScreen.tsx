
"use client";

import { useEffect, useState } from "react";

export default function LoadingScreen() {
    const [visible, setVisible] = useState(true);
    const [checked, setChecked] = useState(false);
  useEffect(() => {
    const hasVisited = localStorage.getItem("portfolio-visited");

    if (hasVisited) {
      setChecked(true);
      return;
    }

    setVisible(true);
    setChecked(true);

    const timer = window.setTimeout(() => {
      setVisible(false);
      localStorage.setItem("portfolio-visited", "true");
    }, 2400);

    return () => window.clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="loading-screen">
      <div className="loading-scene">
        <div className="cube cube-one">
          <span />
        </div>

        <div className="cube cube-two">
          <span />
        </div>

        <div className="cube cube-three">
          <span />
        </div>

        <div className="cube cube-four">
          <span />
        </div>

        <div className="cube cube-five">
          <span />
        </div>

        <div className="loading-content">
          <p className="loading-label">A THOUGHT ON DESIGN</p>

          <h1>
            Good design makes
            <br />
            complexity feel <span>simple.</span>
          </h1>

          <div className="loading-progress">
            <div className="loading-progress-fill" />
          </div>
        </div>
      </div>

      <style jsx>{`
        .loading-screen {
          position: fixed;
          inset: 0;
          z-index: 9999;
          display: grid;
          place-items: center;
          overflow: hidden;
          background: #080d19;
          color: #f5f5f2;
          animation: screen-exit 0.45s ease 1.95s forwards;
        }

        .loading-scene {
          position: relative;
          display: grid;
          width: 100%;
          height: 100%;
          place-items: center;
          perspective: 1000px;
          overflow: hidden;
        }

        .loading-content {
          position: relative;
          z-index: 5;
          width: min(90%, 650px);
          text-align: center;
          animation: content-appear 0.8s ease both;
        }

        .loading-label {
          margin-bottom: 25px;
          color: #6e8cff;
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.25em;
        }

        .loading-content h1 {
          font-size: clamp(30px, 5vw, 58px);
          font-weight: 600;
          line-height: 1.15;
          letter-spacing: -0.055em;
        }

        .loading-content h1 span {
          color: #5479ff;
        }

        .loading-progress {
          width: 110px;
          height: 2px;
          margin: 38px auto 0;
          overflow: hidden;
          background: #ffffff20;
        }

        .loading-progress-fill {
          width: 100%;
          height: 100%;
          background: #426bff;
          transform: scaleX(0);
          transform-origin: left;
          animation: progress 1.35s ease forwards;
        }

        .cube {
          position: absolute;
          width: var(--size);
          height: var(--size);
          background: var(--cube-color);
          border: 1px solid #ffffff18;
          box-shadow:
            inset -12px -12px 25px #00000035,
            inset 8px 8px 20px #ffffff12,
            0 20px 60px #00000035;
          transform-style: preserve-3d;
          animation: float var(--duration) ease-in-out infinite alternate,
            rotate var(--rotation) linear infinite;
        }

        .cube span {
          position: absolute;
          inset: 0;
          background: linear-gradient(
            135deg,
            #ffffff25,
            transparent 55%
          );
        }

        .cube-one {
          --size: 100px;
          --cube-color: #2447c7;
          --duration: 4s;
          --rotation: 12s;
          top: 17%;
          left: 16%;
        }

        .cube-two {
          --size: 65px;
          --cube-color: #426bff;
          --duration: 5s;
          --rotation: 15s;
          top: 22%;
          right: 19%;
        }

        .cube-three {
          --size: 125px;
          --cube-color: #101c35;
          --duration: 5.5s;
          --rotation: 18s;
          bottom: 12%;
          left: 23%;
        }

        .cube-four {
          --size: 75px;
          --cube-color: #172b56;
          --duration: 4.5s;
          --rotation: 14s;
          bottom: 18%;
          right: 17%;
        }

        .cube-five {
          --size: 35px;
          --cube-color: #5479ff;
          --duration: 3.5s;
          --rotation: 10s;
          top: 48%;
          right: 10%;
        }

        @keyframes float {
          from {
            translate: 0 0;
          }
          to {
            translate: 0 -35px;
          }
        }

        @keyframes rotate {
          from {
            rotate: 0deg;
          }
          to {
            rotate: 360deg;
          }
        }

        @keyframes content-appear {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes progress {
          to {
            transform: scaleX(1);
          }
        }

        @keyframes screen-exit {
          to {
            opacity: 0;
            visibility: hidden;
            pointer-events: none;
          }
        }

        @media (max-width: 640px) {
          .cube-one {
            --size: 65px;
            top: 19%;
            left: 7%;
          }

          .cube-two {
            --size: 45px;
            top: 25%;
            right: 8%;
          }

          .cube-three {
            --size: 85px;
            bottom: 15%;
            left: 7%;
          }

          .cube-four {
            --size: 55px;
            bottom: 17%;
            right: 8%;
          }

          .cube-five {
            --size: 25px;
            right: 5%;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          .cube,
          .loading-content,
          .loading-progress-fill,
          .loading-screen {
            animation: none;
          }

          .loading-progress-fill {
            transform: scaleX(1);
          }
        }
      `}</style>
    </div>
  );
}
