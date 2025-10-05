export function VideoCard(props: any) {
  return (
    <div className="p-2 cursor-pointer">
      <img src={props.image}></img>

      <div className="grid grid-cols-12 pt-2">
        <div className="col-span-2">
          <img className="rounded-full w-20 h-20" src={props.thumbImage}></img>
        </div>

        <div className="col-span-10 pl-5">
          <div>{props.title}</div>
          <div className="col-span-10  text-gray-600 text-base">
            {props.author}
          </div>

          <div className="col-span-10 text-gray-600 text-base">
            {props.views} | {props.timeStamp}
          </div>
        </div>
      </div>
    </div>
  );
}
