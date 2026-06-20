import { getInitials, generateAvatarColor, cn } from '../../utils/helpers';

interface AvatarProps {
  name: string;
  id?: string;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  className?: string;
}

const sizeMap = {
  xs: 'h-6 w-6 text-xs',
  sm: 'h-8 w-8 text-sm',
  md: 'h-10 w-10 text-sm',
  lg: 'h-12 w-12 text-base',
};

export function Avatar({ name, id = name, size = 'sm', className }: AvatarProps) {
  const colorClass = generateAvatarColor(id);
  return (
    <div
      className={cn(
        'flex items-center justify-center rounded-full text-white font-semibold flex-shrink-0',
        sizeMap[size],
        colorClass,
        className
      )}
    >
      {getInitials(name)}
    </div>
  );
}
