import React, { useCallback, useRef, useState } from 'react';
import goiasData from '../assets/goias.svg.json';

export default function GoiasMap() {
  const mapRef = useRef(null);
  const [activeMunicipality, setActiveMunicipality] = useState(null);

  const showMunicipality = useCallback((event, name) => {
    if (event.pointerType === 'touch') return;
    const mapBounds = mapRef.current?.getBoundingClientRect();
    const pathBounds = event.currentTarget.getBoundingClientRect();
    if (!mapBounds) return;

    setActiveMunicipality({
      name,
      x: pathBounds.left - mapBounds.left + pathBounds.width / 2,
      y: Math.max(32, pathBounds.top - mapBounds.top - 8),
      pointer: true,
    });
  }, []);

  const hideMunicipality = useCallback((event) => {
    if (event.pointerType !== 'touch') setActiveMunicipality(null);
  }, []);

  return (
    <div className="atlas-map" ref={mapRef}>
      <span className="atlas-map__scanline map-scanline" aria-hidden="true" />
      <svg
        viewBox={`0 0 ${goiasData.width} ${goiasData.height}`}
        preserveAspectRatio="xMidYMid meet"
        className="atlas-map__svg"
        role="img"
        aria-label="Malha dos 246 municípios de Goiás"
      >
        <g>
          {goiasData.municipios.map((municipality) => (
            <path
              key={municipality.id}
              d={municipality.d}
              className="mapa-municipio"
              onPointerEnter={(event) => showMunicipality(event, municipality.name)}
              onPointerLeave={hideMunicipality}
              onClick={() => setActiveMunicipality({ name: municipality.name, pointer: false })}
            />
          ))}
        </g>
      </svg>
      {activeMunicipality?.pointer && (
        <span
          className="atlas-map__tooltip"
          style={{ left: activeMunicipality.x, top: activeMunicipality.y }}
          aria-hidden="true"
        >
          {activeMunicipality.name}
        </span>
      )}
      <div className="atlas-map__status" aria-live="polite">
        <span className="atlas-map__status-dot" aria-hidden="true" />
        <span>{activeMunicipality?.name ?? 'Passe ou toque na malha para ver o município'}</span>
        <span className="atlas-map__source">Malha IBGE</span>
      </div>
    </div>
  );
}
