import React, { useState } from 'react';
import Wheel from './Wheel';
import { JELLY_BEANS } from './jellybeans';
import styled from 'styled-components';

const AppContainer = styled.div`
  min-height: 100vh;
  width: 100vw;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background-color: #f0fdf4; /* Light green background */
  font-family: 'Inter', sans-serif;
  padding: 2rem;
`;

const Title = styled.h1`
  font-size: 3rem;
  font-weight: 800;
  color: #166534;
  margin-bottom: 2rem;
  text-shadow: 2px 2px 4px rgba(0,0,0,0.1);
  text-align: center;
`;

const SpinButton = styled.button`
  margin-top: 3rem;
  padding: 1rem 3rem;
  font-size: 1.5rem;
  font-weight: bold;
  color: white;
  background-color: #ef4444;
  border: none;
  border-radius: 9999px;
  cursor: pointer;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
  transition: all 0.2s ease-in-out;

  &:hover {
    background-color: #dc2626;
    transform: scale(1.05);
  }

  &:disabled {
    background-color: #fca5a5;
    cursor: not-allowed;
    transform: none;
  }
`;

const ModalOverlay = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  width: 100vw;
  height: 100vh;
  background-color: rgba(0, 0, 0, 0.6);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 50;
`;

const ModalContent = styled.div`
  background-color: white;
  padding: 3rem;
  border-radius: 1rem;
  box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04);
  max-width: 90%;
  width: 500px;
  text-align: center;
`;

const ColorName = styled.h2`
  font-size: 2rem;
  font-weight: bold;
  margin-bottom: 1.5rem;
  color: #1f2937;
`;

const FlavorText = styled.p`
  font-size: 1.5rem;
  color: #4b5563;
  margin-bottom: 2rem;
  line-height: 1.5;
`;

const Highlight = styled.span`
  font-weight: bold;
  color: #ef4444;
`;

function App() {
  const [rotation, setRotation] = useState(0);
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedBean, setSelectedBean] = useState(null);
  const [showModal, setShowModal] = useState(false);

  const spinWheel = () => {
    if (isSpinning) return;

    setIsSpinning(true);
    setShowModal(false);

    // Calculate a random slice (0 to 9)
    const numSlices = JELLY_BEANS.length;
    const randomIndex = Math.floor(Math.random() * numSlices);

    // Calculate the target rotation
    // The pointer is at the top (12 o'clock).
    // Our SVG starts at -90deg (top).
    // Slice 0 is from 0 to 36 degrees in the SVG coordinate space.
    // To bring slice `randomIndex` to the top, we need to rotate backwards by its angle.
    // Let's add multiple full rotations (e.g., 5-10 spins) for effect.

    const spins = Math.floor(Math.random() * 5) + 5; // 5 to 9 full rotations
    const sliceAngle = 360 / numSlices;

    // In our Wheel component, we use transform: rotate(${props => props.rotation}deg);
    // The top pointer points at 0 degrees relative to the WheelContainer.
    // The slices are arranged starting from 0 (rotated -90deg in SVG).
    // Actually, slice 0 starts at 12 o'clock because of the -90deg rotation on the SVG.
    // The center of slice 0 is at sliceAngle / 2 = 18 degrees.
    // So to point exactly at the center of slice `randomIndex`:
    // targetAngle = 360 - (randomIndex * sliceAngle + 18)

    const targetAngle = 360 - (randomIndex * sliceAngle + 18);
    const totalRotation = rotation + (spins * 360) + (targetAngle - (rotation % 360));

    setRotation(totalRotation);

    // Wait for the transition to finish (4s)
    setTimeout(() => {
      setIsSpinning(false);
      setSelectedBean(JELLY_BEANS[randomIndex]);
      setShowModal(true);
    }, 4000);
  };

  return (
    <AppContainer>
      <Title>Bean Spinner Game</Title>

      <Wheel rotation={rotation} />

      <SpinButton onClick={spinWheel} disabled={isSpinning}>
        {isSpinning ? 'Spinning...' : 'SPIN THE WHEEL'}
      </SpinButton>

      {showModal && selectedBean && (
        <ModalOverlay>
          <ModalContent>
            <ColorName>You landed on {selectedBean.colorName}!</ColorName>
            <FlavorText>
              Will it be <Highlight>{selectedBean.flavor1}</Highlight> or <Highlight>{selectedBean.flavor2}</Highlight>?
            </FlavorText>
            <SpinButton onClick={() => setShowModal(false)} style={{ marginTop: '1rem' }}>
              Spin Again
            </SpinButton>
          </ModalContent>
        </ModalOverlay>
      )}
    </AppContainer>
  );
}

export default App;
