const ChildComponent=({name, age})=>{
  return (
    <div style={{border:'2px solid', padding:'10px', marginTop:'10px'}}>
      <h3>Child Component</h3>
      <p><strong>Name:</strong> {name}</p>
      <p><strong>Age:</strong> {age}</p>
    </div>
  );
};

export default ChildComponent;