interface EmptyStateProps {
  title: string;
  message?: string;
}

export const EmptyState = ({ title, message }: EmptyStateProps) => {
  return (
    <div className="empty-state">
      <p className="empty-state__title">{title}</p>
      {message ? <p className="empty-state__message">{message}</p> : null}
    </div>
  );
};
