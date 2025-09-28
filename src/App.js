// src/App.js
import React from "react";
import "./App.css";
import { makeGundamTheme, palettes } from "./theme/gundamTheme";

import {
  Arwes,
  SoundsProvider,
  createSounds,
  ThemeProvider,
  withSounds,
} from "arwes";
import { BrowserRouter as Router, Switch, Route } from "react-router-dom";
import Index from "pages/index";
import ZumboSim from "pages/zumbosim";
import UiTest from "pages/uitest";
import { ThemeProvider as SCThemeProvider } from "styled-components";

const mySounds = {
  shared: { volume: 1 },
  players: {
    click: {
      sound: { src: ["/sound/click.mp3"] },
      settings: { oneAtATime: true },
    },
    hover: {
      sound: { src: ["/sound/ask.mp3"] },
      settings: { oneAtATime: true },
    },
    typing: {
      sound: { src: ["/sound/typing.mp3"] },
      settings: { oneAtATime: true },
    },
    deploy: {
      sound: { src: ["/sound/deploy.mp3"] },
      settings: { oneAtATime: true },
    },
    warning: {
      sound: { src: ["/sound/warning.mp3"] },
      settings: { oneAtATime: true },
    },
    error: {
      sound: { src: ["/sound/error.mp3"] },
      settings: { oneAtATime: true },
    },
    info: {
      sound: { src: ["/sound/information.mp3"] },
      settings: { oneAtATime: true },
    },
  },
};

function App() {
  const [faction, setFaction] = React.useState("efsf");
  const theme = React.useMemo(() => makeGundamTheme(faction), [faction]);
  const bgSrc = `/bg-${faction}.jpg`;

  return (
    <SCThemeProvider theme={theme}>
      <ThemeProvider theme={theme}>
        <SoundsProvider sounds={createSounds(mySounds)}>
          <Arwes background={bgSrc} pattern="/glow.png">
            <FactionSelector
              faction={faction}
              setFaction={setFaction}
              palettes={palettes}
            />

            <Router>
              <Switch>
                <Route path="/" exact>
                  <Index hud={theme.color.info.main} />
                </Route>
                <Route path="/zumbosim" exact>
                  <ZumboSim hud={theme.color.info.main} />
                </Route>
                <Route path="/uitest" exact>
                  <UiTest hud={theme.color.info.main} />
                </Route>
              </Switch>
            </Router>
          </Arwes>
        </SoundsProvider>
      </ThemeProvider>
    </SCThemeProvider>
  );
}

/** Custom dropdown so hovering plays bleeps */
function FactionSelectorBase({ faction, setFaction, palettes, sounds }) {
  const [open, setOpen] = React.useState(false);
  const keys = Object.keys(palettes);
  const [highlight, setHighlight] = React.useState(
    Math.max(0, keys.indexOf(faction))
  );

  const playHover = () => sounds?.hover?.play?.();
  const playClick = () => sounds?.click?.play?.();

  const selectFaction = (key) => {
    playClick();
    setFaction(key);
    setOpen(false);
  };

  return (
    <div
      style={{
        position: "fixed",
        right: 12,
        top: 12,
        zIndex: 9999,
        background: "rgba(0,0,0,0.5)",
        padding: 8,
        borderRadius: 8,
        width: 220,
      }}
    >
      <label style={{ color: "#fff", fontSize: 12, display: "block" }}>
        Faction
      </label>

      {/* Button that opens dropdown */}
      <button
        type="button"
        onClick={() => {
          playHover();
          setOpen((v) => !v);
        }}
        style={{
          width: "100%",
          textAlign: "left",
          padding: "10px 12px",
          borderRadius: 8,
          border: "1px solid rgba(255,255,255,0.25)",
          background: "rgba(0,0,0,0.35)",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        {palettes[faction]?.name ?? faction}
      </button>

      {/* Custom dropdown list */}
      {open && (
        <div
          style={{
            marginTop: 6,
            border: "1px solid rgba(255,255,255,0.25)",
            borderRadius: 8,
            background: "rgba(0,0,0,0.65)",
            maxHeight: 240,
            overflowY: "auto",
            boxShadow: "0 6px 20px rgba(0,0,0,0.5)",
          }}
        >
          {keys.map((k, i) => {
            const selected = k === faction;
            return (
              <div
                key={k}
                onMouseEnter={() => {
                  setHighlight(i);
                  playHover();
                }}
                onClick={() => selectFaction(k)}
                style={{
                  padding: "10px 12px",
                  cursor: "pointer",
                  color: selected ? "#00F5FF" : "#E6F7FF",
                  background:
                    i === highlight ? "rgba(255,255,255,0.08)" : "transparent",
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    width: 8,
                    height: 8,
                    borderRadius: "50%",
                    background: selected ? "#00F5FF" : "rgba(255,255,255,0.25)",
                  }}
                />
                {palettes[k].name}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

const FactionSelector = withSounds()(FactionSelectorBase);

export default App;
