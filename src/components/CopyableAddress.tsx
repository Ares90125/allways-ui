import React, { useState } from 'react';
import { Tooltip, Typography } from '@mui/material';
import { FONTS } from '../theme';

const shortAddr = (addr: string) =>
  addr.length > 10 ? `${addr.slice(0, 4)}..${addr.slice(-4)}` : addr;

interface CopyableAddressProps {
  address: string;
  fontSize?: string;
  color?: string;
}

const CopyableAddress: React.FC<CopyableAddressProps> = ({
  address,
  fontSize = '0.7rem',
  color = 'text.secondary',
}) => {
  const [copied, setCopied] = useState(false);

  const handleClick = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      // Clipboard write rejected (non-secure context, permission denied, etc.).
      // Leave the tooltip on the address so the user knows the copy did not happen.
    }
  };

  return (
    <Tooltip title={copied ? 'Copied!' : address} arrow placement="top">
      <Typography
        component="span"
        onClick={handleClick}
        sx={{
          fontFamily: FONTS.mono,
          fontSize,
          color,
          cursor: 'pointer',
          '&:hover': { textDecoration: 'underline' },
        }}
      >
        {shortAddr(address)}
      </Typography>
    </Tooltip>
  );
};

export default CopyableAddress;
