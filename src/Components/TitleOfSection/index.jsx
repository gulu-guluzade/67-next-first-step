const TitleOfSection = ({ title }) => {
  return (
    <div className="flex items-end justify-start gap-1.5">
      <h2 className="capitalize text-3xl text-slate-950 font-medium whitespace-nowrap">{title}</h2>
      <div className="h-0.5 w-full bg-slate-950"></div>
    </div>
  )
}

export default TitleOfSection