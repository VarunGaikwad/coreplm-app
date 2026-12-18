// Table components
import React from 'react';

interface TableProps {
  children: React.ReactNode;
  className?: string;
}

export const Table: React.FC<TableProps> = ({ 
  children, 
  className = '',
}) => (
  <div className={`overflow-x-auto ${className}`}>
    <table className="w-full text-left border-collapse">
      {children}
    </table>
  </div>
);

interface TableHeadProps {
  children: React.ReactNode;
  className?: string;
}

export const TableHead: React.FC<TableHeadProps> = ({ 
  children, 
  className = '' 
}) => (
  <thead className={`bg-light-surface-container border-b border-light-outline-variant ${className}`}>
    {children}
  </thead>
);

interface TableBodyProps {
  children: React.ReactNode;
  className?: string;
}

export const TableBody: React.FC<TableBodyProps> = ({ 
  children, 
  className = '' 
}) => (
  <tbody className={`divide-y divide-light-outline-variant ${className}`}>
    {children}
  </tbody>
);

interface TableRowProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  selected?: boolean;
  zebra?: boolean;
}

export const TableRow: React.FC<TableRowProps> = ({ 
  children, 
  className = '',
  onClick,
  selected = false,
  zebra = false,
}) => (
  <tr 
    className={`
      ${onClick ? 'cursor-pointer' : ''}
      ${selected ? 'bg-light-secondary-container/50' : ''}
      ${zebra ? 'bg-light-surface-container-low/50' : ''}
      ${onClick && !selected ? 'hover:bg-light-surface-container-low' : ''}
      transition-colors duration-state-change
      ${className}
    `}
    onClick={onClick}
  >
    {children}
  </tr>
);

interface TableHeaderProps {
  children: React.ReactNode;
  className?: string;
  scope?: 'col' | 'row';
  width?: string;
  align?: 'left' | 'center' | 'right';
  onClick?: () => void;
}

export const TableHeader: React.FC<TableHeaderProps> = ({ 
  children, 
  className = '',
  scope = 'col',
  width,
  align = 'left',
  onClick,
}) => (
  <th 
    scope={scope}
    onClick={onClick}
    className={`
      px-gutter-md py-1.5 font-label text-label-sm text-light-on-surface-variant
      border-b border-light-outline-variant bg-light-surface-container
      ${align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : ''}
      ${width ? `w-[${width}]` : ''}
      ${onClick ? 'cursor-pointer select-none hover:bg-light-surface-container-high' : ''}
      ${className}
    `}
    style={width ? { width } : undefined}
  >
    {children}
  </th>
);

interface TableCellProps {
  children: React.ReactNode;
  className?: string;
  align?: 'left' | 'center' | 'right';
  width?: string;
  noWrap?: boolean;
}

export const TableCell: React.FC<TableCellProps> = ({ 
  children, 
  className = '',
  align = 'left',
  width,
  noWrap = false,
}) => (
  <td 
    className={`
      px-gutter-sm py-1.5 border-b border-light-outline-variant
      ${align === 'center' ? 'text-center' : align === 'right' ? 'text-right' : ''}
      ${width ? `w-[${width}]` : ''}
      ${noWrap ? 'whitespace-nowrap' : ''}
      ${className}
    `}
    style={width ? { width } : undefined}
  >
    {children}
  </td>
);

// Sortable header for future use
interface SortableHeaderProps extends TableHeaderProps {
  sortDirection?: 'asc' | 'desc' | null;
  onSort?: () => void;
}

export const SortableHeader: React.FC<SortableHeaderProps> = ({
  children,
  sortDirection,
  onSort,
  className = '',
  ...props
}) => (
  <TableHeader
    className={`${className}`}
    onClick={onSort}
    {...props}
  >
    <div className="flex items-center gap-gutter-xs">
      {children}
      {onSort && (
        <span className="material-symbols-outlined text-body-sm" aria-hidden="true">
          {sortDirection === 'asc' ? 'arrow_upward' : sortDirection === 'desc' ? 'arrow_downward' : 'unfold_more'}
        </span>
      )}
    </div>
  </TableHeader>
);