export default function PaperIcon({ name }) {
  return (
    <img
      key={name}
      className="icon-inline"
      src={`https://img.icons8.com/papercut/64/${name}.png`}
      width="20"
      height="20"
      alt=""
      referrerPolicy="no-referrer"
      fetchPriority="low"
      decoding="async"
      onLoad={name === 'delete-sign' ? (event) => { event.currentTarget.dataset.ready = ''; } : undefined}
      onError={(event) => { event.currentTarget.style.visibility = 'hidden'; }}
    />
  );
}
