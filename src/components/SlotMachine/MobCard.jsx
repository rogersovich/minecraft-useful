export default function MobCard({ mob }) {
  return (
    <div className="flex flex-col items-center gap-1">
      <div className="w-16 h-16 rounded-lg bg-white border-2 border-mc-stone flex items-center justify-center overflow-hidden">
        <span className="text-mc-dark text-[10px] font-bold text-center leading-tight px-1">
          {mob.name}
        </span>
      </div>
    </div>
  )
}
