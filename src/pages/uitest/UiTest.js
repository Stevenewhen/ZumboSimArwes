// pages/uitest/UiTest.js
import React, { useMemo, useCallback, useState, useRef, useEffect } from "react";
import "./style.css";

import Page from "components/Page";
import Content from "components/Content";
import Project from "components/Project";
import Footer from "components/Footer";
import ButtonLink from "components/ButtonLink";

export default function UiTest() {
  // ---- state ----
  const [shield, setShield] = useState(6); // 0..6
  const [resources, setResources] = useState(2); // 0..10
  const [ex, setEx] = useState(2); // 0..10
  const [hand, setHand] = useState(5);
  const [deck, setDeck] = useState(45);
  const [trash, setTrash] = useState(0);

  // Flip state + animation lock
  const [flipped, setFlipped] = useState(false);
  const [animating, setAnimating] = useState(false);
  const innerRef = useRef(null);

  // ---- derived ----
  const level = useMemo(() => resources + ex, [resources, ex]);
  const fmt2 = useCallback((n) => n.toString().padStart(2, "0"), []);

  // ---- helpers ----
  const inc = useCallback((setter, current, delta, min = 0, max = Infinity) => {
    setter(Math.min(max, Math.max(min, current + delta)));
  }, []);

  const drawCard = useCallback(
    (n) => {
      if (n > 0) {
        const take = Math.min(deck, n);
        setDeck((d) => d - take);
        setHand((h) => h + take);
      } else if (n < 0) {
        const give = Math.min(hand, -n);
        setHand((h) => h - give);
        setDeck((d) => d + give);
      }
    },
    [deck, hand]
  );

  // Keyboard support for Resources (Left/Right arrows, Shift = ±5)
  const onResourcesKey = (e) => {
    const step = e.shiftKey ? 5 : 1;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      inc(setResources, resources, -step, 0, 10);
    }
    if (e.key === "ArrowRight") {
      e.preventDefault();
      inc(setResources, resources, +step, 0, 10);
    }
  };

  // Flip handlers
  const handleFlip = useCallback(() => {
    if (animating) return; // prevent spam during transition
    setAnimating(true);
    setFlipped((f) => !f);
  }, [animating]);

  const onFlipKey = (e) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      handleFlip();
    }
  };

  // When the CSS transition ends, clear the animation lock
  useEffect(() => {
    const node = innerRef.current;
    if (!node) return;
    const onEnd = (evt) => {
      if (evt.propertyName === "transform") setAnimating(false);
    };
    node.addEventListener("transitionend", onEnd);
    return () => node.removeEventListener("transitionend", onEnd);
  }, []);

  const exIsZero = ex === 0;

  return (
    <>
      <Page>
        <Content>
          <Project animate header="UI Test — HUD">
            {() => (
              <div className="ui-wrap">
                {/* ===== Card Stage (ABOVE HUD) ===== */}
                <div className="flip-stage" aria-label="Card stage">
                  <div
                    className={`flip-card ${flipped ? "is-flipped" : ""}`}
                    role="button"
                    aria-pressed={flipped}
                    tabIndex={0}
                    onClick={handleFlip}
                    onKeyDown={onFlipKey}
                    title={flipped ? "Back side" : "Front side"}
                  >
                    <div className="flip-card-inner" ref={innerRef}>
                      {/* FRONT */}
                      <div className="flip-face flip-front">
                        <img
                          src="/ST01-001.webp"
                          alt="Card Front"
                          className="card-img"
                          draggable="false"
                        />
                      </div>

                      {/* BACK */}
                      <div className="flip-face flip-back">
                        <img
                          src="/CardBack.png"
                          alt="Card Back"
                          className="card-img"
                          draggable="false"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* ===== HUD ===== */}
                <div className="hud-card" data-density="cozy">
                  <div className="hud-inner">
                    <div
                      className="hud-row"
                      role="group"
                      aria-label="Battle HUD"
                    >
                      {/* Shield */}
                      <div className="pill" aria-label={`Shield ${shield}`}>
                        <span className="label label-cyan">Shield</span>
                        <span className="glyph" aria-hidden>
                          ⬢
                        </span>
                        <span className="num">{shield}</span>
                      </div>

                      <span className="divider" aria-hidden>
                        |
                      </span>

                      {/* Resources */}
                      <div
                        className="pill pill-resources"
                        onKeyDown={onResourcesKey}
                      >
                        <div className="res-core">
                          <span className="label label-cyan">Resources</span>
                          <div className="innerpill innerpill-cyan">
                            <span className="dot dot-cyan" />
                            <span className="num">{fmt2(resources)}</span>
                          </div>
                        </div>

                        <div
                          className={`res-ex ${ex === 0 ? "disabled" : ""}`}
                          title={
                            ex === 0 ? "No EX resources" : `${ex} EX resources`
                          }
                        >
                          <div className="innerpill innerpill-yellow">
                            <span className="dot dot-yellow" />
                            <span className="num">{fmt2(ex)}</span>
                          </div>
                        </div>
                      </div>

                      <span className="divider" aria-hidden>
                        |
                      </span>

                      {/* Level */}
                      <div
                        className="pill pill-level"
                        aria-label={`Level ${level}`}
                      >
                        <span className="label lv-label">Lv.</span>
                        <span className="num lv-value">{level}</span>
                      </div>

                      <span className="divider" aria-hidden>
                        |
                      </span>

                      {/* Hand */}
                      <div className="pill" aria-label={`Hand ${hand}`}>
                        <span className="glyph" aria-hidden>
                          🃏
                        </span>
                        <span className="label label-cyan">Hand</span>
                        <span className="num">{hand}</span>
                      </div>

                      {/* Deck */}
                      <div className="pill" aria-label={`Deck ${deck}`}>
                        <span className="glyph" aria-hidden>
                          📚
                        </span>
                        <span className="label label-cyan">Deck</span>
                        <span className="num">{deck}</span>
                      </div>

                      {/* Trash */}
                      <div className="pill" aria-label={`Trash ${trash}`}>
                        <span className="glyph" aria-hidden>
                          🗑️
                        </span>
                        <span className="label label-cyan">Trash</span>
                        <span className="num">{trash}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* ===== Controls ===== */}
                <div className="grid">
                  {/* Shield */}
                  <div className="panel">
                    <strong>Shield</strong>
                    <div className="row">
                      <button
                        className="btn"
                        onClick={() => inc(setShield, shield, -1, 0, 6)}
                        disabled={shield <= 0}
                      >
                        -
                      </button>
                      <button
                        className="btn"
                        onClick={() => inc(setShield, shield, +1, 0, 6)}
                        disabled={shield >= 6}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Resources */}
                  <div className="panel">
                    <strong>Resources</strong>
                    <div className="row">
                      <button
                        className="btn"
                        onClick={() => inc(setResources, resources, -1, 0, 10)}
                        disabled={resources <= 0}
                      >
                        -
                      </button>
                      <button
                        className="btn"
                        onClick={() => inc(setResources, resources, +1, 0, 10)}
                        disabled={resources >= 10}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* EX */}
                  <div className="panel">
                    <strong>EX Resources</strong>
                    <div className="row">
                      <button
                        className="btn btn-yellow"
                        onClick={() => inc(setEx, ex, -1, 0, 5)}
                        disabled={ex <= 0}
                      >
                        -
                      </button>
                      <button
                        className="btn btn-yellow"
                        onClick={() => inc(setEx, ex, +1, 0, 5)}
                        disabled={ex >= 5}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* Draw/Return */}
                  <div className="panel">
                    <strong>Draw / Return</strong>
                    <div className="row">
                      <button
                        className="btn"
                        onClick={() => drawCard(+1)}
                        disabled={deck <= 0}
                      >
                        +1
                      </button>
                      <button
                        className="btn"
                        onClick={() => drawCard(+5)}
                        disabled={deck <= 0}
                      >
                        +5
                      </button>
                      <button
                        className="btn"
                        onClick={() => drawCard(-1)}
                        disabled={hand <= 0}
                      >
                        -1
                      </button>
                      <button
                        className="btn"
                        onClick={() => drawCard(-5)}
                        disabled={hand <= 0}
                      >
                        -5
                      </button>
                    </div>
                  </div>

                  {/* Trash */}
                  <div className="panel">
                    <strong>Trash</strong>
                    <div className="row">
                      <button
                        className="btn"
                        onClick={() => inc(setTrash, trash, -1, 0)}
                        disabled={trash <= 0}
                      >
                        -
                      </button>
                      <button
                        className="btn"
                        onClick={() => inc(setTrash, trash, +1, 0)}
                      >
                        +
                      </button>
                    </div>
                  </div>

                  {/* NEW: Flip control */}
                  <div className="panel">
                    <strong>Card</strong>
                    <div className="row">
                      <button
                        className="btn"
                        onClick={handleFlip}
                        aria-pressed={flipped}
                        disabled={animating}
                        title={animating ? "Flipping..." : "Flip the card"}
                      >
                        {flipped ? "Show Front" : "Flip Card"}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </Project>
        </Content>
      </Page>
      <Footer />
    </>
  );
}
