export const Pagination: React.FC<{ total: number; page: number; limit: number; onPage: (p: number) => void; onLimit: (l: number) => void }> = ({ total, page, limit, onPage, onLimit }) => {
  const pages = Math.ceil(total / limit) || 1;
  return (
    <div className="flex items-center gap-2">
      <button className="btn" disabled={page<=1} onClick={() => onPage(page-1)}>Prev</button>
      <span>Page {page} / {pages}</span>
      <button className="btn" disabled={page>=pages} onClick={() => onPage(page+1)}>Next</button>
      <select className="input w-32" value={limit} onChange={e => onLimit(Number(e.target.value))}>
        {[10,20,50].map(n => <option key={n} value={n}>{n} / page</option>)}
      </select>
    </div>
  );
};