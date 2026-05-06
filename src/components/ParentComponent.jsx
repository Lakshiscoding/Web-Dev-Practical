import ChildComponent from './ChildComponent';

const ParentComponent = () => {
  const name = "Laksh";
  const age = 20;

  return (
    <div className="card">
      <h2>Parent Component</h2>
      <ChildComponent name={name} age={age} />
    </div>
  );
};

export default ParentComponent;