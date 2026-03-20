import { memo } from 'react';

/**
 * Group / parent node wrapping CIS safeguards that belong to the same
 * integer-prefix group (e.g. all "1.x" safeguards).
 * data: { label }
 */
const SafeguardGroupNode = memo(({ data }) => {
  const { label } = data;

  return (
    <div className="safeguard-group-node">
      <div className="safeguard-group-label">{label}</div>
    </div>
  );
});

SafeguardGroupNode.displayName = 'SafeguardGroupNode';
export default SafeguardGroupNode;
