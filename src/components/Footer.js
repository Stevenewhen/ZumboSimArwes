import React from "react";
import { Footer as ArwesFooter, Link as ArwesLink } from "arwes";
import styled from "styled-components";

const Wrapper = styled(ArwesFooter)`
  min-height: var(--footer-height);
`;

const Inner = styled.div`
  max-width: 960px;
  margin: 0 auto;
  padding: 28px 20px;
  text-align: center;
  font-size: 14px;
  line-height: 1.6;
  opacity: 0.9;

  p {
    margin: 0 0 10px;
  }
`;

export default function Footer() {
  return (
    <Wrapper animate>
      <Inner>
        <p>
          Gundam and its associated trademarks and copyrights are owned by SOTSU
          SUNRISE, SOTSU SUNRISE MBS, BANDAI. This fansite is created for fans
          of the Gundam property and is not affiliated with, endorsed, or
          sponsored by the official Gundam brand.
        </p>

        <p>
          Support the official release at{" "}
          <ArwesLink
            href="https://www.gundam-gcg.com/"
            target="_blank"
            rel="noopener noreferrer"
          >
            https://www.gundam-gcg.com/
          </ArwesLink>
          . To find stores and events near you, use the TCG+ App.
        </p>

        <p>
          Simulator website and engine created by Dan Ugore.{" "}
          <ArwesLink
            href="https://zumbosim.com/privacy"
            target="_blank"
            rel="noopener noreferrer"
          >
            ZumboSim Privacy Policy
          </ArwesLink>
        </p>

        <p style={{ opacity: 0.8, marginTop: 12 }}>
          © {new Date().getFullYear()} Fan project. All rights reserved.
        </p>
      </Inner>
    </Wrapper>
  );
}
