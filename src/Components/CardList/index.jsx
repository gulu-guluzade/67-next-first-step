import listItems from "@/Mock/listItems";

const CardList = () => {
  return (
    <ul className="grid grid-cols-4 gap-10">
      {listItems.map(({ id, title, src }) => {
        return (
          <li
            key={id}
            className="p-2.5 bg-white flex flex-col items-center justify-center gap-y-1.5"
          >
            <div className="flex items-center justify-center">
              <img src={src} alt="image" />
            </div>
            <h4 className="uppercase text-slate-950 font-medium">{`${title} ${id}`}</h4>
          </li>
        );
      })}
    </ul>
  );
};

export default CardList;
