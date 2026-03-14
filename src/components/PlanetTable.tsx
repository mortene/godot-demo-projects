import type { PlanetPosition } from "@/lib/types";

type Props = {
  bodies: PlanetPosition[];
};

export function PlanetTable({ bodies }: Props) {
  return (
    <table style={{ width: "100%", borderCollapse: "collapse", marginBottom: 24 }}>
      <thead>
        <tr>
          <th align="left">Body</th>
          <th align="left">Longitude</th>
          <th align="left">True sidereal sign</th>
          <th align="left">Degree in sign</th>
          <th align="left">House</th>
          <th align="left">Rx</th>
        </tr>
      </thead>
      <tbody>
        {bodies.map((b) => (
          <tr key={b.key}>
            <td>{b.key}</td>
            <td>{b.longitude.toFixed(2)}°</td>
            <td>{b.trueSiderealSign}</td>
            <td>{b.degreeInSign?.toFixed(2)}°</td>
            <td>{b.house}</td>
            <td>{b.retrograde ? "Yes" : "No"}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
