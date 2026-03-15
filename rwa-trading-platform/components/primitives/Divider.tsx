'use client';
import React from 'react';

export interface DividerProps {
  orientation?: 'horizontal' | 'vertical';
  spacing?:     'none' | 'sm' | 'md' | 'lg';
  strength?:    'subtle' | 'default' | 'strong';
  className?:   string;
}

const STRENGTH = {
  subtle:  'var(--border-subtle,  rgba(255,255,255,0.06))',
  default: 'var(--edge-light,     rgba(255,255,255,0.10))',
  strong:  'var(--border-strong,  rgba(255,255,255,0.18))',
};

const SPACING = { none:'0', sm:'8px', md:'16px', lg:'24px' };

export const Divider: React.FC<DividerProps> = ({
  orientation='horizontal', spacing='none', strength='default', className='',
}) => {
  const color = STRENGTH[strength];
  if (orientation === 'vertical') {
    return (
      <span
        className={['inline-block flex-shrink-0', className].join(' ')}
        style={{ width:'1px', alignSelf:'stretch', background:color, marginLeft:SPACING[spacing], marginRight:SPACING[spacing] }}
        role="separator" aria-orientation="vertical"
      />
    );
  }
  return (
    <hr
      className={['border-none flex-shrink-0', className].join(' ')}
      style={{ height:'1px', background:color, marginTop:SPACING[spacing], marginBottom:SPACING[spacing] }}
      role="separator"
    />
  );
};
export default Divider;
