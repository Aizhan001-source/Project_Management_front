export const StatBox = ({
  label,
  value,
}: {
  label: string;
  value: string | number | undefined;
}) => {
  return (
    <div className="p-3 border rounded-lg bg-white">
      <p className="text-gray-500 text-sm">{label}</p>
      <p className="text-lg font-semibold">
        {value ?? 0}
      </p>
    </div>
  );
};