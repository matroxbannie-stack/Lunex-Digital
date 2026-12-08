export default function Loader({ label = "Loading..." }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 gap-4">
      <div className="relative w-14 h-14">
        <div className="absolute inset-0 rounded-full border-2 border-primary-500/20" />
        <div className="absolute inset-0 rounded-full border-t-2 border-primary-500 animate-spin" />
        <div className="absolute inset-2 rounded-full border-t-2 border-accent-400 animate-spin [animation-duration:1.5s]" />
      </div>
      <p className="text-slate-500 text-sm">{label}</p>
    </div>
  );
}
