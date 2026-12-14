// import './App.css';
// // import  HexColor  from './Hexcolor.jsx'
// import HexColor from './HexColor';

// function App() {
//   return (
//     <div className='background'>
//       <Header header={"JavaScript"}/>
//       <HexColor/>
//     </div>
//   );
// }

// function Header({header}){
//   return(<>
//       <header className='Header'>{header}</header>
//     </>)
// }

// export default App;



import './App.css';
import Task from './Task'
function App() {
  return (
    <div className='background'>
      <Header header={"JavaScript"} />
      <Task/>
    </div>
  );
}

function Header({ header }) {
  return (
    <>
      <header className='Header'>{header}</header>
    </>
  );
}

export default App;
