import Icon from "./Icon";

export default function ServiceCard({
  index,
  title,
  description,
  icon,
}: {
  index: number;
  title: string;
  description: string;
  icon: string;
}) {
  return (
    <div className="group bg-black border border-gold/10 hover:border-gold/40 p-8 transition-colors duration-300">
      <div className="flex items-center justify-between mb-7">
        <div className="w-12 h-12 rounded-full border border-gold/40 flex items-center justify-center text-gold group-hover:bg-gold group-hover:text-black transition-colors duration-300">
          <Icon name={icon} className="w-5 h-5" />
        </div>
        <span className="font-cairo text-gold-dim text-xs tracking-widest group-hover:text-gold transition-colors duration-300">
          {String(index).padStart(2, "0")}
        </span>
      </div>
      <h3 className="font-cairo font-bold text-lg mb-3">{title}</h3>
      <p className="text-muted text-sm leading-7">{description}</p>
    </div>
  );
}
