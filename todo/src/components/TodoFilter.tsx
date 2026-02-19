type FilterType = 'all' | 'active' | 'completed';

interface TodoFilterProps {
  currentFilter: FilterType;
  onFilterChange: (filter: FilterType) => void;
  activeCount: number;
}

function TodoFilter({ currentFilter, onFilterChange, activeCount }: TodoFilterProps) {
  return (
    <div className="filter-buttons">
      <button
        className={`btn btn-filter ${currentFilter === 'all' ? 'active' : ''}`}
        onClick={() => onFilterChange('all')}
      >
        Все
      </button>
      <button
        className={`btn btn-filter ${currentFilter === 'active' ? 'active' : ''}`}
        onClick={() => onFilterChange('active')}
      >
        Активные ({activeCount})
      </button>
      <button
        className={`btn btn-filter ${currentFilter === 'completed' ? 'active' : ''}`}
        onClick={() => onFilterChange('completed')}
      >
        Завершённые
      </button>
    </div>
  );
}

export default TodoFilter;
