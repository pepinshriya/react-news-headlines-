function SearchBar({ value, onChange }) {
  return (
    <input
      type="text"
      placeholder="Search articles..."
      value={value}
      onChange={onChange}
      style={{
        width: '100%',
        padding: '10px',
        fontSize: '1rem',
        marginBottom: '20px',
        borderRadius: '8px',
        border: '1px solid #ccc',
      }}
    />
  );
}

export default SearchBar;


