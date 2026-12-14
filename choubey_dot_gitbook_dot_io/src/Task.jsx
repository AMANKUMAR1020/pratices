//20 - Note-Taking App with Markdown Support
// import React, { useState } from 'react';
// import './App.css';

// export default function Task(){
//   const [notes, setNotes] = useState([
//     { id: 1, title: 'Note 1', content: 'This is note 1' },
//     { id: 2, title: 'Note 2', content: 'This is note 2' },
//   ]);
//   const [searchTerm, setSearchTerm] = useState('');

//   const handleSearchNotes = (searchTerm) => {
//     const filteredNotes = notes.filter((note) =>
//       note.title.includes(searchTerm) || note.content.includes(searchTerm)
//     );
//     setNotes(filteredNotes);
//   };

//   return (
//     <div>
//       <input
//         type="search"
//         value={searchTerm}
//         onChange={(event) => setSearchTerm(event.target.value)}
//       />
//       <button onClick={() => handleSearchNotes(searchTerm)}>Search</button>
//       <ul>
//         {notes.map((note) => (
//           <li key={note.id}>
//             <Note note={note} onEditNote={(note) => handleEditNote(note)} />
//           </li>
//         ))}
//       </ul>
//     </div>
//   );
// }

// function NotePreview({ note }) {
//   const content = Markdown.parse(note.content);

//   return (
//     <div>
//       <h2>{note.title}</h2>
//       <div dangerouslySetInnerHTML={{ __html: content }} />
//     </div>
//   );
// }


// function NoteEditor({ note, onEditNote }) {
//   const [content, setContent] = useState(note.content);

//   const handleEditNote = () => {
//     onEditNote({ ...note, content });
//   };

//   return (
//     <div>
//       <MarkdownEditor
//         value={content}
//         onChange={(value) => setContent(value)}
//       />
//       <button onClick={handleEditNote}>Save</button>
//     </div>
//   );
// }

// function Note({ note, handleEditNote }) {
//   return (
//     <div>
//       <h2>{note.title}</h2>
//       <p>{note.content}</p>
//       <button onClick={() => handleEditNote(note)}>Edit</button>
//     </div>
//   );
// }




// 20 - Note-Taking App with Markdown Support
// import React, { useState } from 'react';
// import './App.css';

// const data = [
//   {id: 1, title: "title1", descriptions: "descriptions1", category: ["categoryA", "categoryB", "categoryF"], complete: false},
//   {id: 2, title: "title2", descriptions: "descriptions2", category: ["categoryA", "categoryB", "categoryF"], complete: false},
//   {id: 3, title: "title3", descriptions: "descriptions3", category: ["categoryC"], complete: false},
//   {id: 4, title: "title4", descriptions: "descriptions4", category: ["categoryC", "categoryB", "categoryD"], complete: false},
//   {id: 5, title: "title5", descriptions: "descriptions5", category: ["categoryA", "categoryB", "categoryC", "categoryD", "categoryE"], complete: false},
//   {id: 6, title: "title6", descriptions: "descriptions6", category: ["categoryA", "categoryB", "categoryF"], complete: false}
// ];

// const Categories = [
//   {id: 1, category: "categoryA"},
//   {id: 2, category: "categoryB"},
//   {id: 3, category: "categoryC"},
//   {id: 4, category: "categoryD"},
//   {id: 5, category: "categoryE"},
//   {id: 6, category: "categoryF"}
// ];

// export default function Task() {
//   const [task, setTask] = useState(data);
//   const [id, setId] = useState(7);
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [category, setCategory] = useState([]);
//   const [complete, setComplete] = useState(false);

//   const reSet = () => {
//     setId(id + 1);
//     setTitle("");
//     setDescription("");
//     setCategory([]);
//     setComplete(false);
//   }

//   const handleEdit = (editId) => {
//     setTask(task.map(item => 
//       item.id === editId
//         ? { ...item, title, descriptions: description, category, complete }
//         : item
//     ));
//     reSet();
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setTask([
//       ...task,
//       { id, title, descriptions: description, category, complete }
//     ]);
//     reSet();
//   }

//   const handleComplete = (e, id_complete) => {
//     e.preventDefault();
//     setTask(task.map((item) => {
//       if (item.id === id_complete) {
//         return { ...item, complete: !item.complete };
//       }
//       return item;
//     }));
//   }

//   return (
//     <div className='container'>
//       <div className='smallbox'>
//         <CreateTask 
//           title={title}
//           description={description}
//           category={category}
//           complete={complete}
//           handleSubmit={handleSubmit}
//           setTitle={setTitle}
//           setDescription={setDescription}
//           setComplete={setComplete}
//           setCategory={setCategory}
//           Categories={Categories}
//         />
//       </div>
//       <div>
//         {task.length > 1 && <TaskList task={task} Categories={Categories} handleComplete={handleComplete}/>}
//       </div>

//       <div>
//         {task.length > 1 && task.map((item) => (
//           <EditTask 
//             key={item.id}
//             id={item.id}
//             title={item.title}
//             description={item.descriptions}
//             category={item.category}
//             complete={item.complete}
//             handleEdit={handleEdit}
//             setTitle={setTitle}
//             setDescription={setDescription}
//             setComplete={setComplete}
//             setCategory={setCategory}
//             Categories={Categories}        
//           />
//         ))}
//       </div>
//     </div>
//   );
// }

// function CreateTask({title, description, category, complete, handleSubmit, setTitle, setDescription, setCategory, setComplete, Categories}) {
//   const handleCategoryChange = (e) => {
//     const selectedCategory = e.target.value;
//     if (category.includes(selectedCategory)) {
//       setCategory(category.filter(cat => cat !== selectedCategory)); // Remove category
//     } else {
//       setCategory([...category, selectedCategory]); // Add category
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit} className='form'>
//       <div>
//         <label className='text' htmlFor="title">Title</label>
//         <input 
//           className='input_text' 
//           name='title'
//           type='text'
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />
//       </div>

//       <div>
//         <label className='text' htmlFor="description">Description</label>
//         <input 
//           className='input_text' 
//           name='description'
//           type='text'
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//         />
//       </div>

//       <div>
//         <select
//           className='selection-select'
//           multiple={true}
//           value={category}
//           onChange={handleCategoryChange}
//         >
//           <option className='selection-option' value=''>Select Categories</option>
//           {Categories.map((data) => (
//             <option 
//               key={data.id} 
//               className='selection-option' 
//               value={data.category}
//             >
//               {data.category}
//             </option>
//           ))}
//         </select>
//       </div>

//       <div>
//         <label htmlFor="mark">Complete</label>
//         <input 
//           className='input_text' 
//           name='complete'
//           type='checkbox'
//           checked={complete}
//           onChange={() => setComplete(!complete)}
//         />
//       </div>

//       <button className='btn'>Submit</button>
//     </form>
//   );
// }

// function TaskList({task, Categories, handleComplete}) {
//   return (
//     <div>
//       {Categories.map((category) => (
//         <div style={{display: 'flex', margin: '5px'}} key={category.id}>
//           <List 
//             cat={category.category}
//             task={task.filter((item) => item.category.includes(category.category))}
//             handleComplete={handleComplete}
//           />
//         </div>
//       ))}
//     </div>
//   );
// }

// function List({cat, task, handleComplete}) {
//   return (
//     <div className='smallbox'>
//       <h2>{cat}</h2>
//       {task.map((item, index) => (
//         <div key={index} className='smallbox2'>
//           <p className='text'>{item.id}</p>
//           <p className='text'>{item.title}</p>
//           <p className='text'>{item.description}</p>
//           <p className='checkbox' onClick={(e) => handleComplete(e, item.id)}>
//             {item.complete ? "Completed" : "Incomplete"}
//           </p>
//         </div>
//       ))}
//     </div>
//   );
// }

// function EditTask({id, title, description, category, complete, handleEdit, setTitle, setDescription, setCategory, setComplete, Categories}) {
//   const handleCategoryChange = (e) => {
//     const selectedCategory = e.target.value;
//     if (category.includes(selectedCategory)) {
//       setCategory(category.filter(cat => cat !== selectedCategory)); // Remove category
//     } else {
//       setCategory([...category, selectedCategory]); // Add category
//     }
//   };

//   return (
//     <form onSubmit={(e) => { e.preventDefault(); handleEdit(id); }} className='form'>
//       <div>
//         <label className='text' htmlFor="title">Title</label>
//         <input 
//           className='input_text' 
//           name='title'
//           type='text'
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />
//       </div>

//       <div>
//         <label className='text' htmlFor="description">Description</label>
//         <input 
//           className='input_text' 
//           name='description'
//           type='text'
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//         />
//       </div>

//       <div>
//         <select
//           className='selection-select'
//           multiple={true}
//           value={category}
//           onChange={handleCategoryChange}
//         >
//           <option className='selection-option' value=''>Select Categories</option>
//           {Categories.map((data) => (
//             <option 
//               key={data.id} 
//               className='selection-option' 
//               value={data.category}
//             >
//               {data.category}
//             </option>
//           ))}
//         </select>
//       </div>

//       <div>
//         <label htmlFor="mark">Complete</label>
//         <input 
//           className='input_text' 
//           name='complete'
//           type='checkbox'
//           checked={complete}
//           onChange={() => setComplete(!complete)}
//         />
//       </div>

//       <button className='btn'>Submit</button>
//     </form>
//   );
// }







//19 - To-Do List with Task Categorization
// import React, { useState } from 'react';
// import './App.css';

// const data = [
//   {id:1, title:"title1", descriptions:"descriptions1", category:"categoryA", complete : false},
//   {id:2, title:"title2", descriptions:"descriptions2", category:"categoryB", complete : false},
//   {id:3, title:"title3", descriptions:"descriptions3", category:"categoryC", complete : false},
//   {id:4, title:"title4", descriptions:"descriptions4", category:"categoryD", complete : false},
//   {id:5, title:"title5", descriptions:"descriptions5", category:"categoryE", complete : false},
//   {id:6, title:"title6", descriptions:"descriptions6", category:"categoryF", complete : false}
// ]

// const Categories = [
//   {id:1, category:"categoryA"},
//   {id:2, category:"categoryB"},
//   {id:3, category:"categoryC"},
//   {id:4, category:"categoryD"},
//   {id:5, category:"categoryE"},
//   {id:6, category:"categoryF"}
// ]

// export default function Task() {
//   const [task, setTask] = useState(data);
//   const [id, setId] = useState(7);
//   const [title, setTitle] = useState("");
//   const [description, setDescription] = useState("");
//   const [category, setCategory] = useState("");
//   const [complete, setComplete] = useState(false);

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     setTask([
//       ...task,
//       { id: id, title: title, descriptions: description, category: category, complete: complete }
//     ]);
//     setId(id + 1);
//     setTitle("");
//     setDescription("");
//     setCategory("");
//     setComplete(false);
//     console.log(task)
//   }

//   // const handleComplete = ({e,id_complete})=>{
//   //   e.preventDefault();

//   //   setTask(task.map((item)=>{
//   //     if(item.id === id_complete){
//   //         return {id: item.id,
//   //                 title: item.title, 
//   //                 descriptions: item.descriptions, 
//   //                 category: item.category, 
//   //                 complete: !complete
//   //                 }
//   //     }else{
//   //       return item
//   //     }
//   //   }))
//   // }
//   const handleComplete = (e,id_complete)=>{
//     e.preventDefault();
    
//     setTask(task.map((item)=>{
//       if(item.id === id_complete){
//           return {...item,complete: !complete}
//       }
//       return item
//     }))
//     console.log(task)
//   }

//     return (
//     <div className='container'>
//       <div className='smallbox'>
//         <CreateTask 
//           title={title}
//           description={description}
//           category={category}
//           complete={complete}
//           handleSubmit={handleSubmit}
//           setTitle={setTitle}
//           setDescription={setDescription}
//           setComplete={setComplete}
//           setCategory={setCategory}
//           Categories={Categories}
//         />
//       </div>
//       <div>
//         {task.length > 1 && <TaskList task={task} Categories={Categories} handleComplete={handleComplete}/>}
//       </div>
//     </div>
//   );
// }

// function CreateTask({title, description, category, complete,
//   handleSubmit, setTitle, setDescription, setCategory, setComplete, Categories}) {
  
//   return (
//     <form onSubmit={handleSubmit} className='form'>
//       <div>
//         <label className='text' htmlFor="title">Title</label>
//         <input 
//           className='input_text' 
//           name='title'
//           type='text'
//           value={title}
//           onChange={(e) => setTitle(e.target.value)}
//         />
//       </div>
      
//       <div>
//         <label className='text' htmlFor="description">Description</label>
//         <input 
//           className='input_text' 
//           name='description'
//           type='text'
//           value={description}
//           onChange={(e) => setDescription(e.target.value)}
//         />
//       </div>

//       <div>
//         <select
//           className='selection-select' 
//           value={category}
//           onChange={(e) => setCategory(e.target.value)}
//         >
//           <option className='selection-option' value=''>Select</option>
//           {Categories.map((data) => {
//             return (
//               <option 
//                 key={data.id} 
//                 className='selection-option' 
//                 value={data.category}
//               >
//                 {data.category}
//               </option>
//             );
//           })}
//         </select>
//       </div>

//       <div>
//         <label htmlFor="mark">Complete</label>
//         <input 
//           className='input_text' 
//           name='complete'
//           type='checkbox'
//           checked={complete}
//           onChange={() => setComplete(!complete)}
//         />
//       </div>

//       <button className='btn'>Submit</button>
//     </form>
//   );
// }

// function TaskList({task,Categories, handleComplete}){
//   return(<div>
//     {Categories.map((category)=>{
//       return(<div style={{display:'flex', margin:'5px'}} key={category.id}>
//         <List cat={category.category}
//          task={task.filter((item)=> item.category === category.category)}
//          handleComplete={handleComplete}/>
//       </div>
//     )})}
//   </div>)
// }


// function List({cat, task, handleComplete}){
//   return(<div className='smallbox'>
//     <h2>{cat}</h2>
//     {task.map((item,index)=>{
//       return (<div key={index} className='smallbox2'>
//         <p className='text'>{item.id}</p>
//         <p className='text'>{item.title}</p>
//         <p className='text'>{item.description}</p>
//         <p className='checkbox' onClick={(e)=>handleComplete(e,item.id)}>
//         {item.complete ? "Completed" : "Incomplete"}</p>
//       </div>)
//     })}
//   </div>)
// }










//18 - Interactive Quiz with Dynamic Results and Feedback
// import React, { useState } from 'react';
// import './App.css';

// export default function Task() {
//     const [questions, setQuestions] = useState([
//       {
//         question: 'What is the capital of France?',
//         answers: ['Paris', 'London', 'Berlin'],
//         correctAnswer: 'Paris'
//       },
//       {
//         question: 'What is the largest planet in our solar system?',
//         answers: ['Earth', 'Saturn', 'Jupiter'],
//         correctAnswer: 'Jupiter'
//       }
//     ]);
//     const [results, setResults] = useState({ score: 0, feedback: 'backfeed' });
//     const [currentQuestion, setCurrentQuestion] = useState(0);
  
//     const handleAnswerSelected = (answer) => {
//       const correctAnswer = questions[currentQuestion].correctAnswer;
//       if (answer === correctAnswer) {
//         setResults((prevResults) => ({ ...prevResults, score: prevResults.score + 1,feedback:" well done" }));
//       } else {
//         setResults((prevResults) => ({ ...prevResults, feedback: 'Incorrect' }));
//       }
//       setCurrentQuestion(currentQuestion + 1);
//     };
  
//     return (
//       <div>
//         {currentQuestion < questions.length ? (
//           <QuizQuestion
//             question={questions[currentQuestion].question}
//             answers={questions[currentQuestion].answers}
//             onAnswerSelected={handleAnswerSelected}
//           />
//         ) : (
//           <QuizResults results={results} feedback={results.feedback} />
//         )}
//       </div>
//     );
// }


// function QuizResults({ results, feedback }) {
//   return (
//     <div>
//       <h2>Results</h2>
//       <p>Score: {results.score}</p>
//       <p>Feedback: {feedback}</p>
//     </div>
//   );
// }

// function QuizQuestion({ question, answers, onAnswerSelected }) {
//   return (
//     <div>
//       <h2>{question}</h2>
//       {answers.map((answer, index) => (
//         <div key={index}>
//           <input
//             type="radio"
//             name={question}
//             value={answer}
//             onClick={() => onAnswerSelected(answer)}
//           />
//           <span>{answer}</span>
//         </div>
//       ))}
//     </div>
//   );
// }




//18 - Interactive Quiz with Dynamic Results and Feedback
// import React, { useState } from 'react';
// import './App.css';

// const Question = [
//   { id: 1, question: "What is fragmentation1?", options: { a: 'a1', b: 'b1', c: 'c1', d: 'd1' } },
//   { id: 2, question: "What is fragmentation2?", options: { a: 'a2', b: 'b2', c: 'c2', d: 'd2' } },
//   { id: 3, question: "What is fragmentation3?", options: { a: 'a3', b: 'b3', c: 'c3', d: 'd3' } },
//   { id: 4, question: "What is fragmentation4?", options: { a: 'a4', b: 'b4', c: 'c4', d: 'd4' } },
//   { id: 5, question: "What is fragmentation5?", options: { a: 'a5', b: 'b5', c: 'c5', d: 'd5' } },
// ]

// const Answer = [
//   { id: 1, qid: 1, ans: 'c1' },
//   { id: 2, qid: 2, ans: 'a2' },
//   { id: 3, qid: 3, ans: 'd3' },
//   { id: 4, qid: 4, ans: 'b4' },
//   { id: 5, qid: 5, ans: 'c5' },
// ]

// export default function Task() {
//   const [Questions, setQuestions] = useState(Question);
//   const [Answers, setAnswers] = useState(Answer);
//   const [msg, setMsg] = useState("");
//   const [ansId, setAnsId] = useState(1);
//   const [obtainedAnswer, setObtainedAnswer] = useState([]);

//   const checkAnswer = () => {
//     const correctAnswers = obtainedAnswer.filter((answer) => {
//       const correctAnswer = Answers.find(ans => ans.qid === answer.qid);
//       return correctAnswer && correctAnswer.ans === answer.ans;
//     });
//     return correctAnswers.length;
//   }

//   const handleSetAnswer = (qid, ans) => {
//     setObtainedAnswer([...obtainedAnswer, { id: ansId, qid, ans }]);
//     setAnsId(ansId + 1);
//   }

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     if (ansId < 6) {
//       setMsg("Please complete the test");
//       return;
//     }

//     const feedbackValue = checkAnswer();
//     if (feedbackValue === 0) {
//       setMsg("Need to improve");
//     } else if (feedbackValue < 3) {
//       setMsg("Keep it up");
//     } else {
//       setMsg("Well done");
//     }
//   }

//   return (
//     <div className='container'>
//       {Questions.map((ques) => {
//         return (
//           <div key={ques.id}>
//             <p className='text'>{ques.question}</p>
//             <ol>
//               {Object.keys(ques.options).map((option, index) => {
//                 return (
//                   <li key={index} onClick={() => { handleSetAnswer(ques.id, ques.options[option]) }}>
//                     {option} {" "} {ques.options[option]}
//                   </li>
//                 );
//               })}
//             </ol>
//           </div>
//         )
//       })}
//       <button onClick={(e) => handleSubmit(e)} className='btn'>Submit</button>
//       <div className='smallbox'>{msg.length > 0 && msg}</div>
//     </div>
//   );
// }








//18 - Interactive Quiz with Dynamic Results and Feedback
// import React, { useState } from 'react';
// import './App.css';

// const Question = [
//   {id:1, question:"What is fragmentation1?",options:{a:'a1',b:'b1',c:'c1',d:'d1'}},
//   {id:2, question:"What is fragmentation2?",options:{a:'a2',b:'b2',c:'c2',d:'d2'}},
//   {id:3, question:"What is fragmentation3?",options:{a:'a3',b:'b3',c:'c3',d:'d3'}},
//   {id:4, question:"What is fragmentation4?",options:{a:'a4',b:'b4',c:'c4',d:'d4'}},
//   {id:5, question:"What is fragmentation5?",options:{a:'a5',b:'b5',c:'c5',d:'d5'}},
// ]

// const Answer = [
//   {id:1, qid:1, ans:'c1'},
//   {id:2, qid:2, ans:'a2'},
//   {id:3, qid:3, ans:'d3'},
//   {id:4, qid:4, ans:'b4'},
//   {id:5, qid:5, ans:'c5'},
// ]

// export default function Task() {
//   const [Questions, setQuestions] = useState(Question);
//   const [Answers, setAnswers] = useState(Answer);
//   const [msg,setMsg] = useState("");
//   const [ansId,setAnsId] = useState(1);
//   const [obtainedAnswer,setObtainedAnswer] = useState([]);

//   const checkAnswer = ()=>{
//     const correctAnswer = Answers.filter((ans)=> {
//       const temp = obtainedAnswer.find((obtainAns)=> obtainAns.qid === ans.id);
//       return temp && temp.ans === ans.ans;
//     })
//     console.log(correctAnswer)
//     return correctAnswer.length;
//   }

//   const handleSetAnswer = (qid,ans)=>{
//     console.log(qid,ans)

//     setObtainedAnswer([...obtainedAnswer, {id:ansId, qid:qid, ansid:ans}]);
//     setAnsId((ansId)=> ansId + 1);
//     console.log(obtainedAnswer);
//   }

//   const handleSubmit = (e)=>{
//     e.preventDefault();
    
//     if(ansId < 5){
//       setMsg("Please complete the test");
//       return;
//     }
//     const FeedbackValue = checkAnswer();
//     if(FeedbackValue < 0){
//       setMsg("Need to improve")
//     }else if(FeedbackValue < 2){
//       setMsg("Keep it up")
//     }else if(FeedbackValue <= 5){
//       setMsg("well done");
//     }

//     return;
//   }


//   return (
//     <div className='container'>

//         {Questions.map((ques)=>{
//           return (
//           <div key={ques.id}>
//             <p className='text'>{ques.question}</p>
//             <ol>
//               {Object.keys(ques.options).map((option,index)=>{
//                 return(
//                 <li key={index} onClick={()=>{handleSetAnswer(ques.id,ques.options[option])}}>
//                   {option}{" "}{ques.options[option]}
//                   </li>
//                   )
//               })}
//             </ol>
//           </div>)
//         })}
//         <button onClick={(e)=>handleSubmit(e)} className='btn'>Submit</button>
//         <div className='smallbox'>{msg.length > 0 && msg}</div>
//     </div>
//   );
// }








//17 - Drag-and-Drop Feature for Rearranging Items
// import React, { useState } from 'react';
// import './App.css'

// const data = [
//   { id: 1, title: "title1" },
//   { id: 2, title: "title2" },
//   { id: 3, title: "title3" },
//   { id: 4, title: "title4" },
// ];

// export default function Task() {
//   const [items, setItems] = useState(data);
//   const [select, setSelect] = useState(null);

//   const onDragStart = (event, item) => {
//     setSelect(item);
//     event.dataTransfer.setData('text/plain', item.id);
//   };

//   const onDragOver = (event) => {
//     event.preventDefault();
//     let draggable = event.target.closest('.draggable-item');

//     if (draggable) {
//       draggable.classList.add('drop-target');
//     }
//   };

//   const onDrag = (event, value) => {
//     event.preventDefault();
//     if (select && value) {
//       const updatedItems = [...items];
//       const selectIndex = updatedItems.findIndex(item => item.id === select.id);
//       const valueIndex = updatedItems.findIndex(item => item.id === value.id);

//       // Remove the selected item and insert it in the new position
//       updatedItems.splice(selectIndex, 1);
//       updatedItems.splice(valueIndex, 0, select);
      
//       setItems(updatedItems); // Update the state with the new order
//       setSelect(null); // Reset selected item
//       event.target.closest('.draggable-item').classList.remove('drop-target'); // Remove drop target class
//     }
//     console.log(items)
//   };

//   return (
//     <div className='container'>
//       <ol>
//         {items.map((item) =>
//           <DragItem
//             key={item.id}
//             title={item.title}
//             onDragStart={(e) => onDragStart(e, item)}
//             onDragOver={onDragOver}
//             onDrag={(e) => onDrag(e, item)}
//           />
//         )}
//       </ol>
//     </div>
//   );
// }

// function DragItem({ title, onDragStart, onDragOver, onDrag }) {
//   return (
//     <li
//       className='draggable-item'
//       draggable="true"
//       onDragStart={onDragStart}
//       onDragOver={onDragOver}
//       onDrag={onDrag}
//     >
//       {title}
//     </li>
//   );
// }





// //17 - Drag-and-Drop Feature for Rearranging Items
// import React, { useState } from 'react';

// export default function Task() {
//   // Initialize the state for items
//   const [items, setItems] = useState([
//     { id: 1, name: 'Item 1' },
//     { id: 2, name: 'Item 2' },
//     { id: 3, name: 'Item 3' },
//   ]);
//   const [dragging, setDragging] = useState(null);

//   // Handle when dragging starts
//   const handleDragStart = (event, item) => {
//     setDragging(item);
//     event.dataTransfer.setData('text/plain', item.id); // Store the dragged item ID
//   };

//   // Handle drag over to update the drop target indicator
//   const handleDragOver = (event) => {
//     event.preventDefault(); // Required to allow the drop
//     const dropTarget = event.target.closest('.draggable-item');
//     if (dropTarget) {
//       dropTarget.classList.add('drop-target');
//     }
//   };

//   // Handle when an item is dropped
//   const handleDrop = (event, targetItem) => {
//     event.preventDefault();
//     const draggedItem = dragging;

//     // Ensure the item is not the same as the target item
//     if (draggedItem && draggedItem.id !== targetItem.id) {
//       const updatedItems = items.filter((item) => item.id !== draggedItem.id);
//       const targetIndex = items.findIndex((item) => item.id === targetItem.id);

//       updatedItems.splice(targetIndex, 0, draggedItem); // Insert dragged item at the target position
//       setItems(updatedItems);
//     }

//     // Reset the dragging state and remove drop target class
//     setDragging(null);
//     event.target.closest('.draggable-item').classList.remove('drop-target');
//     console.log(items)
//   };

//   return (
//     <div>
//       {items.map((item) => (
//         <DraggableItem
//           key={item.id}
//           item={item}
//           onDragStart={(e) => handleDragStart(e, item)}
//           onDragOver={handleDragOver}
//           onDrop={(e) => handleDrop(e, item)}
//         />
//       ))}
//     </div>
//   );
// }

// function DraggableItem({ item, onDragStart, onDragOver, onDrop }) {
//   return (
//     <div
//       className="draggable-item"
//       draggable="true"
//       onDragStart={onDragStart}
//       onDragOver={onDragOver}
//       onDrop={onDrop}
//     >
//       {item.name}
//       <div className="drag-handle" />
//     </div>
//   );
// }









// //16 - Color Palette Generator
// import { useState } from "react";
// import './App.css';
// import chroma, { random } from 'chroma-js';

// export default function Task() {


//   // const [paletteSize, setPaletteSize] = useState(5);
//   // const [colors, setColors] = useState([]);

//   // const generatePalette = () => {
//   //   const colors = [];
//   //   for (let i = 0; i < paletteSize; i++) {
//   //     colors.push(chroma.random().hex());
//   //   }
//   //   setColors(colors);
//   // };

//   // const copyColors = () => {
//   //   const colorCodes = colors.join(', ');
//   //   navigator.clipboard.writeText(colorCodes);
//   // };

//   // return (
//   //   <div>
//   //     <input
//   //       type="number"
//   //       value={paletteSize}
//   //       onChange={(event) => setPaletteSize(event.target.value)}
//   //     />
//   //     <button onClick={generatePalette}>Generate Palette</button>
//   //     <div>
//   //       {colors.map((color) => (
//   //         <div
//   //           style={{ backgroundColor: color, width: 50, height: 50 }}
//   //         />
//   //       ))}
//   //     </div>
//   //     <button onClick={copyColors}>Copy Color Codes</button>
//   //   </div>
//   // );

//   const [generateColor,setsGenerateColor] = useState([]);
//   const [palette, setPalette] = useState(1);

//   const handleChangeColor = ()=>{
//     let newColor = [];
//     // for(let i=0; i<palette;i++){
//       newColor.push(chroma.random().hex());
//     // }
//     setsGenerateColor([newColor, ...generateColor]);
//   }

//   const handleCopyColor = ()=>{
//     let copyColor = generateColor.join(", ");
//     navigator.clipboard.writeText(copyColor);
//     console.log(copyColor, generateColor)
//   }

//   return (<div className="container">
//     <input type="number"value={palette}  onChange={(e)=>setPalette(e.target.value)}/>

//     {generateColor && generateColor.map((color,index)=>
//       <p key={index} style={{width:"5rem", height:"5rem", backgroundColor:`${color}` }}></p>
//     )}

//     <div>
//       <button
//         onClick={handleChangeColor}
//         className="btn">GenerteColor
//       </button>
//       <button
//         onClick={handleCopyColor}
//         className="btn">Copy Color
//       </button>
//     </div>
//   </div>);
// }













// //15 - Contact Form with Email and Message Validation
// import { useState } from "react";
// import './App.css';

// export default function Task() {
//   const [email, setEmail] = useState('');
//   const [message, setMessage] = useState('');
//   const [errors, setErrors] = useState({});

//   const validateEmail = (email) => {
//     // Email validation logic
//   };

//   const validateMessage = (message) => {
//     // Message validation logic
//   };

//   const handleSubmit = (event) => {
//     event.preventDefault();
//     const errors = {};
//     if (!validateEmail(email)) {
//       errors.email = 'Invalid email';
//     }
//     if (!validateMessage(message)) {
//       errors.message = 'Invalid message';
//     }
//     if (Object.keys(errors).length === 0) {
//       // Submit the form
//     } else {
//       setErrors(errors);
//     }
//   };

//   return (
//     <form onSubmit={handleSubmit}>
//       <input
//         type="email"
//         value={email}
//         onChange={(event) => setEmail(event.target.value)}
//       />
//       <textarea
//         value={message}
//         onChange={(event) => setMessage(event.target.value)}
//       />
//       {errors.email && <p>{errors.email}</p>}
//       {errors.message && <p>{errors.message}</p>}
//       <button type="submit">Submit</button>
//     </form>
//   );
// }


// //15 - Contact Form with Email and Message Validation
// import { useState } from "react";
// import './App.css';

// export default function Task() {
//   const [email,setEmail] = useState("");
//   const [username,setUsername] = useState("");
//   const [password,setPassword] = useState("");
//   const [message,setMessage] = useState("");

//   const [emailError, setEmailError] = useState(false)
//   const [usernameError, setUsernameError] = useState(false)
//   const [passwordError, setPasswordError] = useState(false)

//   const [validate, setValidate] = useState("")

//   const checkEmail = ()=>{
//     let regex = new RegExp("([!#-'*+/-9=?A-Z^-~-]+(\.[!#-'*+/-9=?A-Z^-~-]+)*|\"\(\[\]!#-[^-~ \t]|(\\[\t -~]))+\")@([!#-'*+/-9=?A-Z^-~-]+(\.[!#-'*+/-9=?A-Z^-~-]+)*|\[[\t -Z^-~]*])");
//     // let testEmails = ["notanemail.com", "workingexample@stackabuse.com", "example@yale.edu.com"];
//     // testEmails.forEach((address) => {console.log(regex.test(address))});
//     setEmailError(regex.test(email))
//   }

//   const checkUsername = ()=>{
//     let regex = new RegExp("/^[a-zA-Z0-9]+$/");
//     setUsernameError(regex.test(regex))
//   }

//   const checkPassword = ()=>{
//     let regex = new RegExp("/^[a-zA-Z0-9]+$/");
//     setPasswordError(regex.test(regex))
//   }

//   const checkMessage = ()=>{
//     if(message.length() > 1 ){

//     }else{
//       setValidate("Please fill all the details");
//       return ;
//     }
//   }

//   const handleSubmit = (e)=>{
//     e.preventdefault();

//     if(message.length() > 1 || !emailError || !usernameError || !passwordError){
//       setEmail("");
//       setUsername("");
//       setMessage("");
//       setPassword("");
//     }
//   }

//   return (
//     <div className="container">
//       <form onSubmit={handleSubmit}>
//         <label for="email" className="label">Email:</label>
//         <input 
//           name="email"
//           type="text"
//           className="input" 
//           value={email}
//           onChange={(e)=>{setEmail(e.target.value); checkEmail();}}
//         />
//         {emailError && <p className="text">Please enter valid email</p>}

//         <label for="username" className="label">Username:</label>
//         <input 
//           name="username"
//           type="text"
//           className="input" 
//           value={username}
//           onChange={(e)=>{setUsername(e.target.value); checkUsername();}}
//         />
//         {usernameError && <p className="text">Please enter valid username</p>}

//         <label for="password" className="label">Password:</label>
//         <input 
//           name="password"
//           type="text"
//           className="input" 
//           value={password}
//           onChange={(e)=>{setPassword(e.target.value); checkPassword();}}
//         />
//         {passwordError && <p className="text">Please enter valid password</p>}

//         <label className="label" for="message">Message</label>
//         <input
//           type="text"
//           name="messge"
//           className="input"
//           value={message}
//           onChange={(e)=>{setMessage(e.target.value); checkMessage();}}
//         />
//         <div className="">
          
//         </div>
//         <button className="btn" disabled="true" > Submit </button>
//       </form>

//       <div className="div">
//           <div><p className="text">{email}</p></div>
//           <div><p className="text">{username}</p></div>
//           <div><p className="text">{password}</p></div>
//           <div><p className="text">{message}</p></div>
//         </div>
      
//     </div>
//   );
// }






// //14 - Weather Widget with Temperature and Description

// import { useEffect, useState } from "react";
// import './App.css';

// export default function Task() {
//   const [data, setData] = useState([]);
//   const [id, setId] = useState(0);
//   const [show_hide, setShow_hide] = useState('none');
//   const [dataById, setDataById] = useState(null);

//   const handleSubmit = (e) => {
//     e.preventDefault();

//     // Filter the data by selected id
//     const databyId = data.filter((dataItem) => dataItem.id === parseInt(id));
//     console.log(databyId);

//     // If no data found for the selected id, hide the results
//     if (databyId.length === 0) {
//       setShow_hide('none');
//       return;
//     }

//     setDataById(databyId[0]); // Set the first element from the filtered array
//     setShow_hide('flex');
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       const result = await fetch('https://dummyjson.com/posts')
//         .then((res) => res.json());
//       setData(result.posts);  // Assuming the response contains posts as an array
//     };
//     fetchData();
//   }, []);

//   return (
//     <div className="container">
//       <form onSubmit={handleSubmit}>
//         {data.length > 0 ? (
//           <select className="selection-select" value={id} onChange={(e) => setId(e.target.value)}>
//             <option className="selection-option" value={0} disabled>Select</option>
//             {data.map((dataItem) => (
//               <option key={dataItem.id} className="selection-option" value={dataItem.id}>
//                 {dataItem.title}
//               </option>
//             ))}
//           </select>
//         ) : (
//           <div className="text">Loading...</div>
//         )}

//         <button className="btn" type="submit">Submit</button>
//       </form>

//       {dataById && (
//         <div style={{ display: show_hide }}>
//           <Body dataById={dataById} />
//         </div>
//       )}
//     </div>
//   );
// }

// export function Body({ dataById }) {
//   return (
//     <div className="flexbox">
//       <div className="container1">
//         <div className="text">User ID: {dataById.userId}</div>
//         <p className="text">{dataById.body}</p>

//         <div className="">
//           {dataById.tags && dataById.tags.map((element, index) => (
//             <p className="text" key={index}>{element}</p>
//           ))}
//         </div>

//         <div className="">
//           {dataById.reactions && Object.keys(dataById.reactions).map((reaction, index) => (
//             <p className="text" key={index}>
//               {reaction}: {dataById.reactions[reaction]}
//             </p>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }






//13
// import { useState } from "react";
// import './App.css';
// import logo from './logo.svg'

// const img = [
//   {id:1, url:logo},
//   {id:2, url:logo},
//   {id:3, url:logo},
//   {id:4, url:logo},
// ]
// export default function Task(){

//   const [selectImage, setSelectedImage] = useState("");
//   const setUnSelectedImage = ()=>{
//     setSelectedImage("")
//   }

//   return(<div className="container">
//     <ol>{img.map((image)=>(      
//       <li 
//         key={image.id} 
//         style={{width:"150px", height:"150px"}}
//         onClick={()=>setSelectedImage(image.url)}
//         > <img alt="img" src={image.url}/>
//       </li>
//     ))}</ol>

//       <div>{selectImage && 
//         <div className="lightbox">
//           <button onClick={setUnSelectedImage}>Close</button>
//           <img alt="img" src={selectImage}/>
//         </div>}
//       </div>
//     </div>)
// }

//13 - Dynamic Image Gallery with Lightbox
// import React, { useState } from 'react';
// import './App.css'
// import logo from './logo.svg'
// // import Lightbox from './Lightbox';

// function Task() {
//   const [images, setImages] = useState([
//     { id: 1, url: logo },
//     { id: 2, url: logo },
//     { id: 3, url: logo },
//   ]);
//   const [selectedImage, setSelectedImage] = useState(null);

//   const handleImageSelect = (image) => {
//     setSelectedImage(image);
//   };

//   const handleLightboxClose = () => {
//     setSelectedImage(null);
//   };

//   return (
//     <div>
//       <ul>
//         {images.map((image) => (
//           <li key={image.id}>
//             <img
//               style={{width:"150px", height:"150px"}}
//               src={image.url}
//               alt={image.url}
//               onClick={() => handleImageSelect(image)}
//             />
//           </li>
//         ))}
//       </ul>
//       {selectedImage && (
//         <Lightbox
//           image={selectedImage}
//           onClose={handleLightboxClose}
//         />
//       )}
//     </div>
//   );
// }

// export default Task;

// function Lightbox({ image, onClose }) {
//   return (
//     <div className="lightbox">
//       <img src={image.url} alt={image.url} />
//       <button onClick={onClose}>Close</button>
//     </div>
//   );
// }







// //13 - Dynamic Image Gallery with Lightbox
// import "./App.css";

// export default function Task() {

//   return (<div className="container">
//     <div className="grid">
//       <div className="grid_column_a">

//         <div className="grid_a">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_b">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_c">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_d">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_e">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_f">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//       </div>
//       <div className="grid_column_b">
//       <div className="grid_a">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_b">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_c">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_d">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_e">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_f">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>
//       </div>

//       <div className="grid_column_c">
//       <div className="grid_a">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_b">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_c">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_d">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_e">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_f">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>
//       </div>

//       <div className="grid_column_d">
//       <div className="grid_a">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_b">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_c">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_d">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_e">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>

//         <div className="grid_f">
//           <img alt="img" src="https://images.pexels.com/photos/1563356/pexels-photo-1563356.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
//           className="img"/>
//         </div>
//       </div>
//     </div>
//   </div>);
// }







//12
// import { useState } from "react";
// import "./App.css";

// export default function Task() {
//   const [inputValue, setInputValue] = useState('');
//   const [inputUnit, setInputUnit] = useState('');
//   const [outputUnit, setOutputUnit] = useState('');
//   const [convertedValue, setConvertedValue] = useState('');
//   const [category, setCategory] = useState('temperature'); // Added category to switch between types of conversion

//   const conversionFactors = {
//     temperature: {
//       celsius: {
//         fahrenheit: (value) => (value * 9/5) + 32,
//         kelvin: (value) => value + 273.15,
//       },
//       fahrenheit: {
//         celsius: (value) => (value - 32) * 5/9,
//         kelvin: (value) => (value - 32) * 5/9 + 273.15,
//       },
//       kelvin: {
//         celsius: (value) => value - 273.15,
//         fahrenheit: (value) => (value - 273.15) * 9/5 + 32,
//       },
//     },
//     length: {
//       meter: {
//         foot: (value) => value * 3.2808,
//         inch: (value) => value * 39.3701,
//       },
//       foot: {
//         meter: (value) => value / 3.2808,
//         inch: (value) => value * 12,
//       },
//       inch: {
//         meter: (value) => value / 39.3701,
//         foot: (value) => value / 12,
//       },
//     },
//     weight: {
//       kilogram: {
//         pound: (value) => value * 2.2046,
//         ounce: (value) => value * 35.2739,
//       },
//       pound: {
//         kilogram: (value) => value / 2.2046,
//         ounce: (value) => value * 16,
//       },
//       ounce: {
//         kilogram: (value) => value / 35.2739,
//         pound: (value) => value / 16,
//       },
//     },
//   };

//   const handleConvert = (e) => {
//     e.preventDefault(); // Prevent form submission
//     if (!inputValue || isNaN(inputValue)) {
//       setConvertedValue('Please enter a valid number');
//       return;
//     }
//     const value = parseFloat(inputValue); // Convert the input value to a number
//     const inputUnitConversionFactor = conversionFactors[category][inputUnit][outputUnit];
//     if (inputUnitConversionFactor) {
//       const result = inputUnitConversionFactor(value);
//       setConvertedValue(result);
//     } else {
//       setConvertedValue('Invalid conversion');
//     }
//   };

//   const handleCategoryChange = (e) => {
//     const selectedCategory = e.target.value;
//     setCategory(selectedCategory);
//     setInputUnit(''); // Reset input unit when category changes
//     setOutputUnit(''); // Reset output unit when category changes
//   };

//   return (
//     <>
//       <form>
//         {/* Category Selection */}
//         <select value={category} onChange={handleCategoryChange}>
//           <option value="temperature">Temperature</option>
//           <option value="length">Length</option>
//           <option value="weight">Weight</option>
//         </select>

//         {/* Input Value */}
//         <input
//           type="number"
//           value={inputValue}
//           onChange={(e) => setInputValue(e.target.value)}
//         />

//         {/* Input Unit */}
//         <select value={inputUnit} onChange={(e) => setInputUnit(e.target.value)}>
//           {category === 'temperature' && (
//             <>
//               <option value="celsius">Celsius</option>
//               <option value="fahrenheit">Fahrenheit</option>
//               <option value="kelvin">Kelvin</option>
//             </>
//           )}
//           {category === 'length' && (
//             <>
//               <option value="meter">Meter</option>
//               <option value="foot">Foot</option>
//               <option value="inch">Inch</option>
//             </>
//           )}
//           {category === 'weight' && (
//             <>
//               <option value="kilogram">Kilogram</option>
//               <option value="pound">Pound</option>
//               <option value="ounce">Ounce</option>
//             </>
//           )}
//         </select>

//         {/* Output Unit */}
//         <select value={outputUnit} onChange={(e) => setOutputUnit(e.target.value)}>
//           {category === 'temperature' && (
//             <>
//               <option value="celsius">Celsius</option>
//               <option value="fahrenheit">Fahrenheit</option>
//               <option value="kelvin">Kelvin</option>
//             </>
//           )}
//           {category === 'length' && (
//             <>
//               <option value="meter">Meter</option>
//               <option value="foot">Foot</option>
//               <option value="inch">Inch</option>
//             </>
//           )}
//           {category === 'weight' && (
//             <>
//               <option value="kilogram">Kilogram</option>
//               <option value="pound">Pound</option>
//               <option value="ounce">Ounce</option>
//             </>
//           )}
//         </select>

//         <button onClick={handleConvert}>Convert</button>
//       </form>
//       <p>{convertedValue}</p>
//     </>
//   );
// }






// //12 -  Unit Converter
// import { useState } from "react";
// import "./App.css";

// const instrumentList = [
//   { name: "temperature" },
//   { name: "length" },
//   { name: "weight" },
// ];

// const instrumentListType = [
//   {
//     instrumentTypeOne: "Celsius",
//     instrumentTypeTwo: "Fahrenheit",
//   },
//   {
//     instrumentTypeOne: "Meter",
//     instrumentTypeTwo: "Centimeter",
//   },
//   {
//     instrumentTypeOne: "Kilogram",
//     instrumentTypeTwo: "Gram",
//   },
// ];

// export default function Task() {
//   const [value, setValue] = useState(0);
//   const [result, setResult] = useState(0);
//   const [instrument, setInstrument] = useState(-1);
//   const [instrumentListTypeValue, setinstrumentListTypeValue] = useState(-1);
//   const [showHide, setShowHide] = useState("none");

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     if (value === 0) {
//       setShowHide("block");
//       return;
//     }
//     console.log(typeof(value));

//     if (instrument === 0) {
//       // Temperature conversion
//       setResult(instrumentListTypeValue === 0 ? Number(value) + 10 : Number(value) + 273);
//     } else if (instrument === 1) {
//       // Length conversion
//       setResult(instrumentListTypeValue === 0 ? Number(value) * 100 : Number(value) * 1000);
//     } else if (instrument === 2) {
//       // Weight conversion
//       setResult(instrumentListTypeValue === 0 ? value * 1000 : value * 1000);
//     } else {
//       return;
//     }
//   };

//   return (
//     <div className="container1">
//       <select
//         className="selection-select"
//         value={instrument}
//         onChange={(e) => setInstrument(Number(e.target.value))}
//       >
//         <option className="selection-option" selected disabled>
//           Select
//         </option>

//         {instrumentList.map((instrument, index) => (
//           <option key={index} value={index} className="selection-option">
//             {instrument.name}
//           </option>
//         ))}
//       </select>

//       {instrument !== -1 && (
//         <select
//           className="selection-select"
//           value={instrumentListTypeValue}
//           onChange={(e) => setinstrumentListTypeValue(Number(e.target.value))}
//         >
//           <option className="selection-option" selected disabled>
//             Select
//           </option>

//           {Object.values(instrumentListType[instrument]).map((typeValue, index) => (
//             <option key={index} value={index} className="selection-option">
//               {typeValue}
//             </option>
//           ))}
//         </select>
//       )}

//       <form onSubmit={handleSubmit}>
//         <label htmlFor="value">Enter Data</label>
//         <input
//           type="number"
//           name="value"
//           value={value}
//           onChange={(e) => setValue(e.target.value)}
//           className="input-text"
//         />

//         <button className="button">Submit</button>
//         <p className="result">{result}</p>

//         <div className="div">
//           <p className="error" style={{ display: showHide }}>
//             Error! Please enter the data
//           </p>
//         </div>
//       </form>
//     </div>
//   );
// }





//12 -  Unit Converter

// import { useState } from "react";
// import "./App.css";

// const instrumentList = [
//   {name:"temperature"},
//   {name:"length"},
//   {name:"weight"}
// ]
// // const instrumentListType = [
// //   {
// //     instrumentTypeOne:"calcius",
// //     instrumentTypeTwo:"Faranheight",
// //   },
// //   {
// //     instrumentTypeOne:"meter",
// //     instrumentTypeTwo:"centi-meter",
// //   },
// //   {
// //     instrumentTypeOne:"kilogram",
// //     instrumentTypeTwo:"gram",
// //   },
// // ]
// const instrumentListType = [
//   {
//     instrumentTypeOne:"calcius",
//     instrumentTypeTwo:"Faranheight",
//   },
//   {
//     instrumentTypeOne:"meter",
//     instrumentTypeTwo:"centi-meter",
//   },
//   {
//     instrumentTypeOne:"kilogram",
//     instrumentTypeTwo:"gram",
//   },
// ]
// export default function Task() {
//   const [value,setValue] = useState("");
//   const [result,setResult] = useState("");
//   const [instrument,setInstrument] = useState(-1);
//   const [instrumentListTypeValue,setinstrumentListTypeValue] = useState(-1);
//   const [show_hide, setShow_hide] = useState("none");

//   // useEffect(
//   //   ()=>{
//   //   setShow_hide( show_hide === "block" ? "none" : "block" );
//   // },[show_hide])

//   const handleSubmit = (e)=>{
//     e.preventdefault();
//     if(value === ""){
//       setShow_hide("block");
//       return;
//     }
//     if(instrument === 0 ){
//       setResult(instrumentListTypeValue === 0 ? value + 10 : value + 273);
//       return;
//     }else if(instrument === 1){
//       setResult(instrumentListTypeValue === 0 ? value*100 : value*1000);
//       return;
//     }else if(instrument === 2){
//       setResult(instrumentListTypeValue === 0 ? value*100 : value*1000);
//       return;
//     }else{
//       return;      
//     }

//   }

//   return(<div className="container1">

//     <select className="selection-select" value={instrument}
//         onChange={(e)=>{setInstrument(Number(e.target.value))
//           console.log(Number(e.target.value), instrument);
//         }}>
//       <option className="selection-option" selected disabled>
//         select
//       </option>

//       {instrumentList.map((instrument,index)=>{
//         return <option key={index} value={instrument}   className="selection-option">
//                 {instrument.name}
//               </option>
//       })}
//     </select>


//     <select className="selection-select" value={instrumentListTypeValue}
//       onChange={(e)=>{setinstrumentListTypeValue(Number(e.target.value))}}>
//       <option className="selection-option" selected disabled>
//         select
//       </option>

//       {instrument !== -1 && Object.values(instrumentListType[instrument]).map((TypeValue,index)=>{
//         return <option key={index} value={instrumentListType} className="selection-option">
//                   {TypeValue}
//                   {/* {TypeValue[index]} */}
//                 </option>
//       })}
//     </select>

//     <form onSubmit={handleSubmit}>

//       <p className="text">Enter Data</p>
//       <input
//         type="text"
//         name="value"
//         value={(e)=>setValue(e.target.value)}
//         className="input-text"
//       />

//       <button className="button">Submit</button>
//         <p className="result">{result}</p>
//       <div className="div">
//         <p className="error" style={{display:`${show_hide}` }}>Error! Please enter the data</p>
//       </div>

//     </form>

//   </div>)
// }



// //11 - Simple Quiz App with Multiple Choice
// import { useState } from "react";
// import "./App.css";

// const questions = [
//   { id: 1, qid: 1, ques: "What is the capital of India1?", options: { a: 'Mumbai1', b: 'Lucknow', c: 'Chennai', d: 'Delhi' } },
//   { id: 2, qid: 2, ques: "What is the capital of India2?", options: { a: 'Mumbai2', b: 'Lucknow', c: 'Chennai', d: 'Delhi' } },
//   { id: 3, qid: 3, ques: "What is the capital of India3?", options: { a: 'Mumbai3', b: 'Lucknow', c: 'Chennai', d: 'Delhi' } },
//   { id: 4, qid: 4, ques: "What is the capital of India4?", options: { a: 'Mumbai4', b: 'Lucknow', c: 'Chennai', d: 'Delhi' } },
// ];

// const answers = [
//   { id: 1, qid: 1, ans: 'a' },
//   { id: 2, qid: 2, ans: 'c' },
//   { id: 3, qid: 3, ans: 'b' },
//   { id: 4, qid: 4, ans: 'd' },
// ];

// export default function Task() {
//   const [ans, setAns] = useState([]);  // Store user answers
//   const [marks, setMarks] = useState(0); // Marks should be a number, not a string
//   const [id, setId] = useState(0); // id should start at 0

//   const handleSubmit = (qid, a, e) => {
//     e.preventDefault();
//     setAns((prevAns) => [...prevAns, { id: id, qid: qid, ans: a }]);
//     setId((prevId) => prevId + 1);
//   };

//   const handleAnswer = () => {
//     let result = 0;

//     ans.forEach((ansItem) => {
//       const correctAnswer = answers.find((answer) => answer.qid === ansItem.qid);
//       if (correctAnswer && correctAnswer.ans === ansItem.ans) {
//         result += 1;
//       }
//     });
//     setMarks(result); // Set the total marks
//   };

//   return (
//     <div className="container1">
//       <button className="btn" onClick={handleAnswer}>Get Marks</button>
//       <div className="text">{marks}</div>

//       {questions.map((item) => {
//         return (
//           <div className="text" key={item.id}>
//             <p className="text">{item.ques}</p>

//             {Object.keys(item.options).map((key) => (
//               <div key={key}>
//                 <input
//                   type="radio"
//                   value={key}
//                   onChange={(e) => handleSubmit(item.qid, key, e)}
//                 />
//                 {" "}{item.options[key]}
//               </div>
//             ))}
//           </div>
//         );
//       })}
//     </div>
//   );
// }









// import { useState,useEffect } from "react";
// import "./App.css";

// const questions = [
//   {id:1, qid:1, ques:"what is the capital of india1",options:{a:'mumbai1', b:'luckhnow', c:'chennai', d:'delhi'}},
//   {id:2, qid:2, ques:"what is the capital of india2",options:{a:'mumbai2', b:'luckhnow', c:'chennai', d:'delhi'}},
//   {id:3, qid:3, ques:"what is the capital of india3",options:{a:'mumbai3', b:'luckhnow', c:'chennai', d:'delhi'}},
//   {id:4, qid:4, ques:"what is the capital of india4",options:{a:'mumbai4', b:'luckhnow', c:'chennai', d:'delhi'}},
// ]

// const answers = [
//   {id:1, qid:1, ans:'a'},
//   {id:2, qid:2, ans:'c'},
//   {id:3, qid:3, ans:'b'},
//   {id:4, qid:4, ans:'d'},
// ]



// export default function Task() {
//   // const [data,setData] = useState(null);
//   const [ans,setAns] = useState([]);
//   const [marks,setMarks] = useState("")
//   const [id, setId] = useState(-1);

//   const handleSubmit = (qid,a,e)=>{
//     e.preventbydefault()

//     setId((id)=> id + 1);
//     setAns(...ans, {"id":id,"qid":qid,"ans":a})
//   }

//   const handleAnswer = ()=>{
//     let result = 0;

//     answers.map((ans1)=>{
//       ans.map((ans2)=>{
//         if(ans1.qid === ans2.qid)
//             result += ans1.ans === ans2.ans ? 1 : 0;
//       })      
//     })
//     setMarks(result);
//   }

//   return (
//     <div className="container1">

//       <button className="btn" onClick={handleAnswer}>Marks</button>
//       <text className="text">{marks}</text>
//       {questions !== null && questions.map((item)=>{

//         return (<div className="text" key={item.id}>
        
//           <p className="text">{item.ques}</p>

//           {item.options.map((option,index)=>{
//             return (<div key={index}>
//                   <input
//                   type="radio" 
//                   value={option} 
//                   onClick={(e)=>{handleSubmit(item.qid,option,e)}}/>{" "}{option}
//                 </div>)
//             })}
//         </div>)
//       })}
//     </div>
//   );
// }







// //10 - "What Should I Eat?" Random Recipe Generator
// import { useState,useEffect } from "react";
// import "./App.css";

// export default function Task() {
//   const [data,setData] = useState(null);

//   useEffect(()=>{
//     const dataFetch = async () => {
//       const result = await fetch('https://dummyjson.com/todos').then((res)=> res.json())
//         setData(result.todos);
//     }
//     dataFetch();
//   },[])

//   return (
//     <div className="container1">
//       {data !== null && data.map((item)=>{
//         if(item.completed)
//         return <p className="text" key={item.id}>{item.todo}</p>
//         return true;
//       })}
//     </div>
//   );
// }










// //9 - Meme Generator with Custom Text
// import { useState,useEffect } from "react";
// import "./App.css";
// import logo from './logo.svg'
// export default function Task() {
//   const [image, setImage] = useState('https://i.pinimg.com/originals/2b/e1/08/2be108b651db992d5ae75228db09051a.jpg');
//   const [topText, setTopText] = useState('');
//   const [bottomText, setBottomText] = useState('');
//   const [meme, setMeme] = useState('');

//   const handleGenerateMeme = () => {
//     const memeImage = new Image();
//     memeImage.src = image;
//     const canvas = document.createElement('canvas');
//     canvas.width = memeImage.width;
//     canvas.height = memeImage.height;
//     const ctx = canvas.getContext('2d');
//     ctx.drawImage(memeImage, 0, 0);
//     ctx.fillStyle = 'white';
//     ctx.strokeStyle = 'black';
//     ctx.lineWidth = 2;
//     ctx.font = '30px Impact';
//     ctx.textAlign = 'center';
//     ctx.textBaseline = 'middle';
//     ctx.fillText(topText, canvas.width / 2, canvas.height / 2 - 50);
//     ctx.fillText(bottomText, canvas.width / 2, canvas.height / 2 + 50);
//     setMeme(canvas.toDataURL());
//   };

//   return (
//     <div>
//       <form>
//         <input value={image} onChange={(e) => setImage(e.target.value)} />
//         <input value={topText} onChange={(e) => setTopText(e.target.value)} />
//         <input value={bottomText} onChange={(e) => setBottomText(e.target.value)} />
//         <button onClick={handleGenerateMeme}>Generate Meme</button>
//       </form>
//       <img src={meme} alt="Generated Meme" />
//     </div>
//   );
  // const fonts = [
  //   { id: 1, font: "Verdana, Geneva, Tahoma, sans-serif" },
  //   { id: 2, font: "Franklin Gothic Medium, 'Arial Narrow', Arial, sans-serif" },
  //   { id: 3, font: "Gill Sans, 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif" },
  //   { id: 4, font: "Lucida Sans, 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif" },
  //   { id: 5, font: "Times New Roman, Times, serif" }
  // ];
  // const image = [
  //   { id: 1, font: "Verdana, Geneva, Tahoma, sans-serif" },
  //   { id: 2, font: "Franklin Gothic Medium, 'Arial Narrow', Arial, sans-serif" },
  //   { id: 3, font: "Gill Sans, 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif" },
  //   { id: 4, font: "Lucida Sans, 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif" },
  //   { id: 5, font: "Times New Roman, Times, serif" }
  // ];

  // const [count, setCount] = useState(0);
  // const [img, setImg] = useState(0);

  // const setNewFont = () => {
  //   const result = Math.floor(Math.random()* fonts.length);
  //   const result1 = Math.floor(Math.random()* image.length);
  //   setImg(result1);
  //   setCount(result);
  //   console.log(result)
  //   console.log(result1)
  // };

  // return (
  //   <div className="container1">
  //     <button className="btn" onClick={setNewFont}>Click</button>

  //     <p className="text">{fonts[count].font}</p>
  //     <p className="text">{image[img].font}</p>

  //   </div>
  // );
//}






// //8 - Dynamically Generated Text Art
// import { useState,useEffect } from "react";
// import "./App.css";

// export default function Task() {
//   const [input, setInput] = useState('');
//   const [textArt, setTextArt] = useState('');

//   const generateTextArt = () => {
//     const text = input.split('');
//     const art = [];
//     for (let i = 0; i < text.length; i++) {
//       art.push(<span style={{ fontSize: (i + 1) * 10 }}>{text[i]}</span>);
//     }
//     setTextArt(art);
//   };

//   const handleInputChange = (event) => {
//     setInput(event.target.value);
//     generateTextArt();
//   };

//   return (
//     <div>
//       <input value={input} onChange={handleInputChange} />
//       <div style={{ display: 'flex', flexDirection: 'column' }}>
//         {textArt}
//       </div>
//     </div>
//   );
// }














// //8 - Dynamically Generated Text Art
// import { useState,useEffect } from "react";
// import "./App.css";

// export default function Task() {
//   const fonts = [
//     { id: 1, font: "Verdana, Geneva, Tahoma, sans-serif" },
//     { id: 2, font: "Franklin Gothic Medium, 'Arial Narrow', Arial, sans-serif" },
//     { id: 3, font: "Gill Sans, 'Gill Sans MT', Calibri, 'Trebuchet MS', sans-serif" },
//     { id: 4, font: "Lucida Sans, 'Lucida Sans Regular', 'Lucida Grande', 'Lucida Sans Unicode', Geneva, Verdana, sans-serif" },
//     { id: 5, font: "Times New Roman, Times, serif" }
//   ];

//   const [art, setArt] = useState("");
//   const [count, setCount] = useState(0);

//   const setNewFont = () => {
//     // Using functional update for state to get the latest count value
//     setCount(prevCount => (prevCount + 1) % fonts.length);
//   };

//   useEffect(() => {
//     const result = setInterval(setNewFont, 3000);
//     return () => clearInterval(result); // Cleanup interval on component unmount
//   }, []); // Empty dependency array ensures it runs only once after initial render

//   return (
//     <div className="container1">
//       <input
//         type="text"
//         className="text"
//         style={{ fontFamily: fonts[count].font }}
//         value={art}
//         onChange={(e) => setArt(e.target.value)}
//       />
//     </div>
//   );
// }












// import { useState } from "react";
// import "./App.css";

// export default function Task() {
// 	const [scrollPosition, setScrollPosition] = useState(0);

// 	const handleScroll = (e) => {
//     const { scrollTop, scrollHeight, clientHeight } = e.target;
    
//     console.log(scrollTop, scrollHeight, clientHeight)

// 		const position = Math.ceil(
// 			(scrollTop / (scrollHeight - clientHeight)) * 100
// 		);
//     console.log(position)
// 		setScrollPosition(position);
// 	};

// 	return (
// 		<div
// 			className="scrollable-element"
// 			style={{
// 				height: "300px",
// 				overflowY: "scroll",
// 				border: "1px solid #ccc",
// 			}}
// 			onScroll={handleScroll}
// 		>
// 			<h1 style={{ position: "fixed", color: "red" }}>
// 				Scroll Position: {scrollPosition}px
// 			</h1>
// 			<p>
// 				Each and every modern webpage that we create today tend to have
// 				user interactions. When the user interacts with the web
// 				application events are fired. That event can be a mouse click, a
// 				keypress, or something rare like connecting the battery with a
// 				charger. From the developer side, we need to ‘listen’ to such
// 				events and then make our application respond accordingly. This
// 				is called event handling that provides a dynamic interface to a
// 				webpage. Like JavaScript DOM, React also provides us some
// 				built-in methods to create a listener that responds accordingly
// 				to a specific event.Now we will look at certain rules to keep in
// 				mind while creating events in React. camelCase Convention:
// 				Instead of using lowercase we use camelCase while giving names
// 				of the react events. That simply means we write ‘onClick’
// 				instead of ‘onclick’. Pass the event as a function: In React we
// 				pass a function enclosed by curly brackets as the event listener
// 				or event handler, unlike HTML where we pass the event handler or
// 				event listener as a string. Prevent the default: Just returning
// 				false inside the JSX element does not prevent the default
// 				behavior in react. Instead, we have to call the ‘preventDefault’
// 				method directly inside the event handler function. Each and
// 				every modern webpage that we create today tend to have user
// 				interactions. When the user interacts with the web application
// 				events are fired. That event can be a mouse click, a keypress,
// 				or something rare like connecting the battery with a charger.
// 				From the developer side, we need to ‘listen’ to such events and
// 				then make our application respond accordingly. This is called
// 				event handling that provides a dynamic interface to a webpage.
// 				Like JavaScript DOM, React also provides us some built-in
// 				methods to create a listener that responds accordingly to a
// 				specific event.Now we will look at certain rules to keep in mind
// 				while creating events in React. camelCase Convention: Instead of
// 				using lowercase we use camelCase while giving names of the react
// 				events. That simply means we write ‘onClick’ instead of
// 				‘onclick’. Pass the event as a function: In React we pass a
// 				function enclosed by curly brackets as the event listener or
// 				event handler, unlike HTML where we pass the event handler or
// 				event listener as a string. Prevent the default: Just returning
// 				false inside the JSX element does not prevent the default
// 				behavior in react. Instead, we have to call the ‘preventDefault’
// 				method directly inside the event handler function.
// 			</p>
// 		</div>
// 	);
// }




// //7 - Text Animation Component (Fade/Scroll)
// import { useState } from "react";
// import "./App.css";


// export default function Task() {
    
//     const [opacity,setOpacity] = useState(1);

//     const handleChange = ()=>{
//         const newOpacity = opacity - 0.03;
//         setOpacity(newOpacity > 0 ? newOpacity : 0); 
//     }

//     return (
//     <div className="container1" style={{display:"flex"}}>
//         <div style={{height:"2000px", width:"100%", color:"blue", overflow:'scroll'}}  onScroll={handleChange}>
//             <p style={{
//                 fontSize:"3rem", 
//                 color:"#ec3b3b", 
//                 width:"150px",
//                 height:"300px", 
//                 opacity: opacity, // dynamic opacity
//                 transition: "opacity 0.3s", // Smooth transition
//                 }}>
//                 Welcome to Our Website this is very very intresting Website
//             </p>
//         </div>
//     </div>
//   );


// const [opacity, setOpacity] = useState(0);
// const [yPosition, setYPosition] = useState(20);

// const animateText = () => {
//   setOpacity((prevOpacity) => prevOpacity + 0.01);
//   setYPosition((prevYPosition) => prevYPosition - 2);
// };

// useEffect(() => {
//   const animationInterval = setInterval(animateText, 50);
//   return () => clearInterval(animationInterval);
// }, []);

// return (
//   <p
//     style={{
//       opacity,
//       transform: `translateY(${yPosition}px)`,
//       transition: 'opacity 0.5s, transform 0.5s',
//     }}
//   >
//     Animated Text
//   </p>
//);

//}













//6 - Dynamic Movie List with Filtering and Sorting
// import { useState, useEffect } from "react";
// import "./App.css";

// export default function Task() {
//   const [items, setItems] = useState([]);
//   const [filterItems, setFilterItems] = useState([]);
//   const [categories, setCategories] = useState([]);
//   const [asce, setAsce] = useState("asc");
//   const [selectedCategory, setSelectedCategory] = useState(""); // For managing selected category

//   useEffect(() => {
//     const fetchData = async () => {
//       const result = await fetch("https://dummyjson.com/products").then((res) =>
//         res.json()
//       );

//       setItems(result.products); // Assuming 'products' is the key containing the items
//       setFilterItems(result.products);

//       // Extract categories from the products
//       const categories = result.products.map((item) => item.category);
//       setCategories([...new Set(categories)]); // Remove duplicates
//     };

//     fetchData();
//   }, []); // This will run once after the component mounts

//   const handleCategoryChange = (e) => {
//     const selectedCategory = e.target.value;
//     setSelectedCategory(selectedCategory);
//     if (selectedCategory === "") {
//       setFilterItems(items); // Show all items if no category is selected
//     } else {
//       setFilterItems(items.filter((i) => i.category === selectedCategory));
//     }
//   };

//   const Sorting = (str) => {
//     const sortedItems = [...filterItems];
//     if (str === "asc") {
//       sortedItems.sort((a, b) => a.price - b.price);
//     } else {
//       sortedItems.sort((a, b) => b.price - a.price);
//     }
//     setFilterItems(sortedItems);
//   };

//   return (
//     <div className="container1">
//       <button
//         className="btn"
//         onClick={() => {
//           const newAsce = asce === "asc" ? "desc" : "asc";
//           setAsce(newAsce);
//           Sorting(newAsce);
//         }}
//       >
//         {asce === "asc" ? "Sort by Price (Ascending)" : "Sort by Price (Descending)"}
//       </button>

//       <select
//         className="selection-select"
//         value={selectedCategory}
//         onChange={handleCategoryChange}
//       >
//         <option key={0} className="selection-option" value="">
//           Select
//         </option>
//         {categories.map((item, index) => (
//           <option key={index} className="selection-option" value={item}>
//             {item}
//           </option>
//         ))}
//       </select>

//       <table>
//         <thead>
//           <tr className="text" style={{ fontWeight: "800" }}>
//             <th>Title</th>
//             <th>Category</th>
//             <th>Price</th>
//           </tr>
//         </thead>

//         <tbody>
//           {filterItems.map((item) => (
//             <tr key={item.id} className="ol">
//               <td className="text">{item.title}</td>
//               <td className="text">{item.category}</td>
//               <td className="text">{item.price}</td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// }











//5 - Countdown Timer with Audio
// import { useState,useEffect,useRef } from 'react'
// import audio from './audio/audio.mp3'
// import './App.css'

// export default function Task(){
//     const [count,setCount] = useState(5);
//     const audioRef = useRef(null);

//     const playHandle = ()=>{
//         if(audioRef.current){
//             audioRef.current.play();
//         }
//     }

//     useState(()=>{
//         return clearInterval(setInterval(()=>{
//             if(count === 0){
//                 clearInterval(setInterval)
//                 playHandle();
//             }
//             setCount((count)=> count - 1);
//         },1000));
//     },[count])

//     useEffect(()=>{
//         if(audioRef.current){
//             audioRef.current.pause();
//         }
//     },[audioRef])

//     return (<div className="container">
//         <audio
//             ref={audioRef}
//             src={audio}
//         />
//         <p className='text'>{count}</p>
//     </div>)
// }

// import { useState, useEffect, useRef } from 'react';
// import audioFile from './audio/audio.mp3';
// import './App.css';

// export default function Task() {
//   const [count, setCount] = useState(5);
//   const audioRef = useRef(null); // Correct the ref name

//   const playHandle = () => {
//     if (audioRef.current) {
//       audioRef.current.play(); // Use the audioRef to play the audio
//     }
//   };

//   useEffect(() => {
//     const interval = setInterval(() => {
//       if (count === 0) {
//         clearInterval(interval);
//         playHandle(); // Play the sound when count reaches 0
//       }
//       setCount((prevCount) => prevCount - 1);
//     }, 1000);

//     // setCount(0);

//     return () => clearInterval(interval); // Clean up the interval on unmount
//   }, [count]);

//   useEffect(() => {
//     if (audioRef.current) {
//       audioRef.current.pause(); // This pauses the audio whenever the ref is updated
//     }
//   }, [audioRef]);

//   return (
//     <div className="container">
//       <audio ref={audioRef} src={audioFile} />
//       <p className="text">{count}</p>
//       <button onClick={()=>{audioRef.current.pause()}}>stop</button>
//     </div>
//   );
// }

// //4 - Password Strength Checker
// import { useState } from 'react'
// import './App.css'

// export default function Task(){
//     const [pwd,setPwd] = useState("")

//     return (<div className="container">
//         <div className='text'>Password Strength Checker:</div>

//         <input
//         type='password'
//         className='input_text'
//         value={pwd}
//         onChange={(e)=>setPwd(e.target.value)}/>

//         <p className='text'>{
//         pwd.length >= 1 && pwd.length < 8 ? <p className='text' style={{color:'red'}}>Weak</p> :
//         pwd.length >= 8  && pwd.length < 12  ? <p className='text' style={{color:'yellow'}}>Medium</p> :
//         pwd.length >= 12 ? <p className='text' style={{color:'green'}}>Strong</p> : ''
//         }</p>
//     </div>)
// }

// task: 3
// import { useState } from 'react'
// import './App.css'

// const list = [
//     {title:"A",complete:true},
//     {title:"B",complete:false},
//     {title:"C",complete:true}
// ]

// export default function DynamicList(){
//     const [item,setItem] = useState(list)

//     const handleClick = (index)=>{
//         setItem(item.map((i,ind)=> ind === index ? {...i, complete : !i.complete} : i))
//     }

//     return (<div className="container">
//         <ol>
//             {item.map((item,index)=>{
//                 return (<li
//                 key={index}
//                 className='text'
//                 onClick={()=>{handleClick(index)}}>
//                     {item.complete ? item.title : "Sorry"}
//                 </li>)
//             })}
//         </ol>
//     </div>)
// }
