import React from "react";
import styled from "styled-components";

import Page from "components/Page";
import Content from "components/Content";
import Project from "components/Project";
import Footer from "components/Footer";
import ButtonLink from "components/ButtonLink";

const StyledButton = styled(ButtonLink).attrs({ as: "button" })`
  cursor: pointer;
`;

const ActionButton = styled.button`
  display: inline-block;
  padding: 10px 20px;
  background-color: transparent;
  border: 2px solid #00f5ff;
  color: #00f5ff;
  text-transform: uppercase;
  font-weight: bold;
  font-size: 14px;
  cursor: pointer;
  text-decoration: none;
  letter-spacing: 0.05em;
  transition: all 0.2s ease;
  border-radius: 4px;

  &:hover {
    background-color: rgba(0, 245, 255, 0.1);
    box-shadow: 0 0 10px #00f5ff, 0 0 20px #00f5ff;
  }

  &:active {
    transform: scale(0.97);
    box-shadow: 0 0 6px #00f5ff;
  }
`;

const Center = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 8px;
`;

const Row = styled.div`
  display: flex;
  gap: 8px;
  align-items: center;
  justify-content: center;
  flex-wrap: wrap;

  input[type="text"] {
    min-width: 360px;
    height: 28px;
    padding: 4px 8px;
  }
`;

const Select = styled.select`
  height: 28px;
`;

const Label = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
`;

const H2 = styled.h2`
  margin: 18px 0 6px;
  text-decoration: underline;
`;

const Legal = styled.div`
  max-width: 920px;
  margin-top: 16px;
  font-size: 14px;
  text-align: left;

  a {
    color: #1860c5;
  }
`;

const Btn = styled.button`
  appearance: none;
  border: 1px solid #999;
  background: #eee;
  padding: 6px 10px;
  border-radius: 4px;
  cursor: pointer;
  line-height: 1;
  &:hover {
    filter: brightness(0.96);
  }
`;

export default function ZumboSim() {
  return (
    <>
      <Page>
        <Content>
          <>
            <Project animate header="ZumboSim">
              {() => (
                <Center>
                  {/* Host / Release / Private */}
                  <Row>
                    <ButtonLink to="/photos/perseverance">Host</ButtonLink>
                    <Select defaultValue="GD01">
                      <option value="GD01">GD01 Release</option>
                      <option value="TD">TD Release</option>
                      <option value="PR">Promos</option>
                    </Select>
                    <Label>
                      <input type="checkbox" /> Private
                    </Label>
                  </Row>

                  {/* Room code + Join / Spectate */}
                  <Row>
                    <input type="text" placeholder="" />
                    <ButtonLink to="/photos/curiosity">Join</ButtonLink>
                    <ButtonLink to="/photos/curiosity">Spectate</ButtonLink>
                  </Row>

                  {/* Notifications + Update Cards */}
                  <Row>
                    <span>(Beta) Notifications: Opt In</span>
                    <Label>
                      <input type="checkbox" />
                    </Label>
                  </Row>
                  <Row>
                    <ButtonLink to="/photots/curiosity">
                      Update Cards
                    </ButtonLink>
                  </Row>

                  {/* Lists */}

                  <div>No Rooms</div>

                  <H2>
                    Join Games{" "}
                    <ActionButton style={{ marginLeft: 8 }}>Hide</ActionButton>
                  </H2>
                  <div>No Rooms</div>
                  <H2>
                    Watch Games{" "}
                    <ActionButton style={{ marginLeft: 8 }}>Show</ActionButton>
                  </H2>

                  {/* Optional quick links using your themed ButtonLink */}
                  <Row style={{ marginTop: 10 }}>
                    <ButtonLink to="/photos/perseverance">Host</ButtonLink>
                    <ButtonLink to="/photos/curiosity">Join</ButtonLink>
                    <ButtonLink to="/photos/opportunity">Spectate</ButtonLink>
                  </Row>
                </Center>
              )}
            </Project>
          </>
        </Content>
      </Page>
      <Footer />
    </>
  );
}
