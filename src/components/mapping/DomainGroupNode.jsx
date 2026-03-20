import { memo } from 'react';

/**
 * Group / parent node that wraps all CCF controls belonging to a single domain.
 * data: { label, domainColor }
 */
const DomainGroupNode = memo(({ data }) => {
  const { label, domainColor = '#94A3B8' } = data;

  return (
    <div
      className="domain-group-node"
      style={{
        backgroundColor: `${domainColor}14`,
        borderColor: domainColor,
      }}
    >
      <div className="domain-group-label" style={{ color: domainColor }}>
        {label}
      </div>
    </div>
  );
});

DomainGroupNode.displayName = 'DomainGroupNode';
export default DomainGroupNode;
