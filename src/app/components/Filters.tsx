type Props = {
  activeSource: string;
  onSourceChange: (source: string) => void;
  showSavedOnly: boolean;
  onSavedToggle: () => void;
};

const sources = [
  { value: "all", label: "All" },
  { value: "ycombinator", label: "YC Jobs" },
  { value: "remoteok", label: "RemoteOK" },
  { value: "weworkremotely", label: "WWR" },
];

export default function Filters({
  activeSource,
  onSourceChange,
  showSavedOnly,
  onSavedToggle,
}: Props) {
  return (
    <div className="flex gap-3 flex-wrap items-center">
      {sources.map((source) => (
        <button
          key={source.value}
          onClick={() => onSourceChange(source.value)}
          className={`text-sm px-3 py-1 rounded-full border ${
            activeSource === source.value
              ? "bg-blue-600 text-white border-blue-600"
              : "text-gray-600 border-gray-300"
          }`}
        >
          {source.label}
        </button>
      ))}
      <button
        onClick={onSavedToggle}
        className={`text-sm px-3 py-1 rounded-full border ml-auto ${
          showSavedOnly
            ? "bg-green-600 text-white border-green-600"
            : "text-gray-600 border-gray-300"
        }`}
      >
        Saved only
      </button>
    </div>
  );
}
