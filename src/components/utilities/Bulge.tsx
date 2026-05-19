type BulgeProps = {
  type: "Dark" | "Light";
};

export function Bulge({ type }: BulgeProps) {
  const outer = type === "Dark" ? "darkGradient" : "lightGradient";
  const inner = type === "Dark" ? "lightGradient" : "darkGradient";

  return (
    <>
      <div className={`rounded__div__down ${outer}`}>
        <div className={`round__bg__down ${inner}`} />
      </div>
      <div className={`rounded__div__up ${outer}`}>
        <div className={`round__bg__up ${inner}`} />
      </div>
    </>
  );
}
