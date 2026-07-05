function RequirementCard({ title, message, buttonText, onAction }) {
  return (
    <section className="requirement-card panel">
      <div className="requirement-icon">⚠️</div>

      <div>
        <h2>{title}</h2>
        <p>{message}</p>

        <button className="requirement-button" onClick={onAction}>
          {buttonText}
        </button>
      </div>
    </section>
  );
}

export default RequirementCard;