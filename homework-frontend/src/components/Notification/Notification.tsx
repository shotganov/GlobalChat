import "./Notification.css";

type Value = {
  value: string;
};

export const Notification = ({ value }: Value) => {
  return (
    <div className="error">
      <p>{value}</p>
    </div>
  );
};
