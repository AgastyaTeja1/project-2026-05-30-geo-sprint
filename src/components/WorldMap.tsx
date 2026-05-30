import { memo } from 'react';
import { ComposableMap, Geographies, Geography, ZoomableGroup } from 'react-simple-maps';
import { numericToAlpha2 } from '../utils/isoMapping';

const GEO_URL =
  import.meta.env.VITE_MAP_TOPOLOGY_URL ??
  'https://cdn.jsdelivr.net/npm/world-atlas@2/countries-110m.json';

interface WorldMapProps {
  targetCountry?: string;
  selectedCountry?: string | null;
  onCountryClick?: (countryId: string) => void;
  interactive?: boolean;
}

const COUNTRY_COLORS = {
  default: '#1e2a4a',
  hover: '#2d3f6e',
  target: '#6366f1',
  selected: '#22c55e',
  wrongSelected: '#ef4444',
  border: '#334155',
};

function WorldMap({ targetCountry, selectedCountry, onCountryClick, interactive = false }: WorldMapProps) {
  return (
    <div className="w-full rounded-xl overflow-hidden bg-surface-800 border border-white/10">
      <ComposableMap
        projection="geoMercator"
        projectionConfig={{ scale: 130, center: [0, 20] }}
        style={{ width: '100%', height: 'auto' }}
      >
        <ZoomableGroup zoom={1} minZoom={0.8} maxZoom={4}>
          <Geographies geography={GEO_URL}>
            {({ geographies }) =>
              geographies.map(geo => {
                const alpha2 = numericToAlpha2(geo.id as string | number);
                const isTarget = alpha2 === targetCountry;
                const isSelected = alpha2 === selectedCountry;
                const isCorrectSelected = isSelected && isTarget;
                const isWrongSelected = isSelected && !isTarget;

                let fill = COUNTRY_COLORS.default;
                if (isCorrectSelected) fill = COUNTRY_COLORS.selected;
                else if (isWrongSelected) fill = COUNTRY_COLORS.wrongSelected;
                else if (isTarget && selectedCountry) fill = COUNTRY_COLORS.target;

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    onClick={() => {
                      if (interactive && alpha2 && onCountryClick) {
                        onCountryClick(alpha2);
                      }
                    }}
                    style={{
                      default: {
                        fill,
                        stroke: COUNTRY_COLORS.border,
                        strokeWidth: 0.5,
                        outline: 'none',
                        cursor: interactive && alpha2 ? 'pointer' : 'default',
                        transition: 'fill 0.2s ease',
                      },
                      hover: {
                        fill: interactive && alpha2 ? COUNTRY_COLORS.hover : fill,
                        stroke: COUNTRY_COLORS.border,
                        strokeWidth: 0.5,
                        outline: 'none',
                      },
                      pressed: {
                        fill: interactive && alpha2 ? COUNTRY_COLORS.target : fill,
                        outline: 'none',
                      },
                    }}
                  />
                );
              })
            }
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>
    </div>
  );
}

export default memo(WorldMap);
