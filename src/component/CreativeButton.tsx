const CreativeButton = ({
  text,
  render,
  onClick,
}: {
  text?: string;
  render: () => React.ReactNode;
  onClick: () => void;
}) => {
  return (
    <button
      onClick={onClick}
      className="flex cursor-pointer items-center gap-2 rounded-full bg-neutral-900 p-1 text-neutral-100 inset-shadow-white"
    >
      <div className="rounded-full border border-neutral-400 p-2 shadow-[inset_0px_0px_7px_rgba(255,255,255,0.7)]">
        {render()}
      </div>
      {text && <span className="pr-4 text-sm">{text}</span>}
    </button>
  );
};

export default CreativeButton;
