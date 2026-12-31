export default function Sidebar({ activePage, onChange }) {
  const items = [
    { id: 'home', label: '首页' },
    { id: 'notes', label: '笔记' },
    { id: 'about', label: '关于' },
  ];

  return (
    <aside className="app-left">
      <nav className="app-nav" aria-label="主导航">
        {items.map((item) => (
          <button
            key={item.id}
            className={activePage === item.id ? 'active' : ''}
            type="button"
            onClick={() => onChange(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
