function StudentControls({
  filter,
  onFilterChange,
  search,
  onSearchChange,
  sortDir,
  onSortToggle,
}) {
  return (
    <div className="controls">
      <div className="filters">
        <button
          type="button"
          className={`filter-btn ${filter === 'all' ? 'active' : ''}`}
          onClick={() => onFilterChange('all')}
        >
          All
        </button>
        <button
          type="button"
          className={`filter-btn ${filter === 'pass' ? 'active' : ''}`}
          onClick={() => onFilterChange('pass')}
        >
          Pass
        </button>
        <button
          type="button"
          className={`filter-btn ${filter === 'fail' ? 'active' : ''}`}
          onClick={() => onFilterChange('fail')}
        >
          Fail
        </button>
      </div>

      <input
        className="input search"
        placeholder="Search by name"
        value={search}
        onChange={(e) => onSearchChange(e.target.value)}
      />

      <button type="button" className="btn sort-btn" onClick={onSortToggle}>
        {sortDir === 'desc' ? 'Sort: High → Low' : 'Sort: Low → High'}
      </button>
    </div>
  );
}

export default StudentControls;