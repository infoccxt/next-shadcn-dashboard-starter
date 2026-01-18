type TypePillProps = {
  label: string;
};

export function TypePill({ label }: TypePillProps) {
  return (
    <span className='bg-brand/10 text-brand rounded-full px-2 py-0.5 text-[11px] font-medium'>
      {label}
    </span>
  );
}
