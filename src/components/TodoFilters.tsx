import { FilterType } from '../types/todo';

interface TodoFiltersProps {
  filter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
  completedCount: number;
  onClearCompleted: () => void;
}

export const TodoFilters = ({
  filter,
  onFilterChange,
  activeCount,
  completedCount,
  onClearCompleted,
}: TodoFiltersProps) => {
  const filters: { label: string; value: FilterType }[] = [
    { label: '전체', value: 'all' },
    { label: '진행중', value: 'active' },
    { label: '완료', value: 'completed' },
  ];

  return (
    <div className="flex flex-wrap items-center justify-between gap-4 p-4 bg-white rounded-xl shadow-sm border border-gray-100">
      <div className="text-sm text-gray-600">
        <span className="font-semibold text-blue-500">{activeCount}</span>개의 할 일
      </div>

      <div className="flex gap-2">
        {filters.map(({ label, value }) => (
          <button
            key={value}
            onClick={() => onFilterChange(value)}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === value
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {label}
          </button>
        ))}
      </div>

      {completedCount > 0 && (
        <button
          onClick={onClearCompleted}
          className="text-sm text-gray-500 hover:text-red-500 transition-colors underline"
        >
          완료된 항목 삭제
        </button>
      )}
    </div>
  );
};
