import React from 'react';
import styled from 'styled-components';
import { JELLY_BEANS } from './jellybeans';

const WheelContainer = styled.div`
  position: relative;
  width: 400px;
  height: 400px;
  margin: 0 auto;
  border-radius: 50%;
  border: 8px solid #f8fafc;
  box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
  overflow: hidden;
  transition: transform 4s cubic-bezier(0.2, 0.8, 0.3, 1);
  transform: rotate(${props => props.rotation}deg);
`;

const SvgWheel = styled.svg`
  width: 100%;
  height: 100%;
  transform: rotate(-90deg); /* Start from top */
`;

const Pointer = styled.div`
  position: absolute;
  top: -15px;
  left: 50%;
  transform: translateX(-50%);
  width: 0;
  height: 0;
  border-left: 20px solid transparent;
  border-right: 20px solid transparent;
  border-top: 40px solid #ef4444;
  z-index: 10;
  filter: drop-shadow(0 4px 6px rgba(0,0,0,0.3));
`;

const WheelWrapper = styled.div`
  position: relative;
  padding: 20px;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const CenterCircle = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 60px;
  height: 60px;
  background-color: white;
  border-radius: 50%;
  z-index: 5;
  box-shadow: 0 2px 10px rgba(0,0,0,0.2);
  display: flex;
  align-items: center;
  justify-content: center;
  font-weight: bold;
  color: #333;
`;

export default function Wheel({ rotation }) {
  const numSlices = JELLY_BEANS.length;
  const sliceAngle = 360 / numSlices;

  // Calculate SVG path for a slice
  const createSlicePath = (index) => {
    const startAngle = (index * sliceAngle * Math.PI) / 180;
    const endAngle = ((index + 1) * sliceAngle * Math.PI) / 180;

    const x1 = 50 + 50 * Math.cos(startAngle);
    const y1 = 50 + 50 * Math.sin(startAngle);
    const x2 = 50 + 50 * Math.cos(endAngle);
    const y2 = 50 + 50 * Math.sin(endAngle);

    return `M 50 50 L ${x1} ${y1} A 50 50 0 0 1 ${x2} ${y2} Z`;
  };

  return (
    <WheelWrapper>
      <Pointer />
      <WheelContainer rotation={rotation}>
        <SvgWheel viewBox="0 0 100 100">
          <defs>
            {/* Since SVG gradients are different from CSS gradients, we will need to create SVG gradients
                or use foreignObject. Let's use foreignObject for each slice to keep our CSS gradients. */}
            <clipPath id="slice-clip">
               <path d={createSlicePath(0)} />
            </clipPath>
          </defs>
          {JELLY_BEANS.map((bean, index) => {
            return (
              <g key={bean.id} transform={`rotate(${index * sliceAngle}, 50, 50)`}>
                <foreignObject x="0" y="0" width="100" height="100" clipPath="url(#slice-clip)">
                   <div style={{width: '100%', height: '100%', background: bean.gradient}} />
                </foreignObject>
              </g>
            );
          })}
        </SvgWheel>
      </WheelContainer>
      <CenterCircle>?</CenterCircle>
    </WheelWrapper>
  );
}
