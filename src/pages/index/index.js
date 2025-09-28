import React from "react";
import { Heading } from "arwes";
import styled from "styled-components";
import { Animator } from "@arwes/react-animator";
import { Puffs } from "@arwes/react-bgs";

import Page from "components/Page";
import Content from "components/Content";
import ButtonLink from "components/ButtonLink";
import Footer from "components/Footer";

const Wrapper = styled.div`
  position: relative;
  min-height: 100vh;
  overflow: hidden;
  display: flex;
  flex-direction: column;
`;

const Background = styled.div`
  position: absolute;
  inset: 0;
  z-index: 0;
`;

const Inner = styled.article`
  position: relative;
  z-index: 2;
  flex-direction: column;
  display: flex;
  align-items: center;
  text-align: center;
  gap: 24px;
  padding-top: 120px;
`;

/* 🔸 Theme-aware colors (no hardcoded hexes) */
const Title = styled.div`
  color: ${({ theme }) => theme.color.info.main};
  font-family: "Electrolize", sans-serif;
  font-weight: bold;
  text-transform: uppercase;
  font-size: 64px;
  text-shadow: 0 0 12px ${({ theme }) => theme.color.info.main},
    0 0 24px ${({ theme }) => theme.color.info.main};
`;

const Description = styled.h2`
  font-size: 36px;
  font-weight: normal;
  margin-top: 8px;
  color: ${({ theme }) => theme.color.text.main};
  text-shadow: 0 0 6px ${({ theme }) => theme.color.info.main}80;
`;

const CallToAction = styled.p`
  font-size: 28px;
  padding: 16px 32px;
  margin: 0;
`;

/* Optional: a surface that also reacts to the faction */
const Surface = styled.div`
  background: linear-gradient(
    180deg,
    ${({ theme }) => theme.color.background.light} 0%,
    ${({ theme }) => theme.color.background.main} 100%
  );
  border: 1px solid ${({ theme }) => theme.color.primary.main};
  box-shadow: 0 0 16px ${({ theme }) => theme.color.info.main}33,
    inset 0 0 24px ${({ theme }) => theme.color.primary.light}22;
  border-radius: 16px;
  padding: 24px;
`;

export default function Index({ hud = "#00F5FF" }) {
  return (
    <Wrapper>
      {/* Animated background */}
      <Background>
        <Animator duration={{ enter: 0.6, exit: 0.6, interval: 2.5 }}>
          <Puffs
            color={`${hud}80`} // 👈 follows faction HUD color
            quantity={800}
            padding={20}
            xOffset={[50, -100]}
            yOffset={[50, -100]}
            radiusOffset={[4, 0]}
          />
        </Animator>
      </Background>

      <Page>
        <Content>
          <Inner>
            <Surface>
              <Heading node="h1">
                <Title>
                  Zumbo Simulator
                  <Description>
                    A Fan created GUNDAM Trading Card Game Simulator
                  </Description>
                </Title>
              </Heading>

              <ButtonLink to="zumbosim">
                <CallToAction>Enter</CallToAction>
              </ButtonLink>
              <ButtonLink to="uitest">
                <CallToAction>UI Test</CallToAction>
              </ButtonLink>
            </Surface>
          </Inner>
        </Content>
      </Page>

      <Footer />
    </Wrapper>
  );
}
