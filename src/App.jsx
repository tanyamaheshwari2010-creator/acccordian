import React, { useState } from 'react'
const AccordianItem = ({ question, answer, isOpen, onClick }) => {
  return (
    <div className="border-b border-gray-700 p-4">
      
      <div 
        className="flex justify-between cursor-pointer"
        onClick={onClick}
      >
        <h2 className="text-lg font-semibold">{question}</h2>
        <span>{isOpen ? "-" : "+"}</span>
      </div>

      {isOpen && (
        <p className="mt-2 text-gray-300">
          {answer}
        </p>
      )}

    </div>
  );
};

const App = () => {
  const items=[{
    title:"What is Github and how does it work?",
    content:"GitHub is the home for all developers—a platform where you can share code, contribute to open source projects, or even automate your workflow with tools like GitHub Actions and Packages. If you are just getting started with GitHub, you may know us best as a place for version control and collaboration."
  },
 {
    title:"How do I see GitHub's availability?",
    content:"Check our real-time status report"
 },
{
  title:"Why is GitHub so popular?",
  content:"GitHub is built by developers for developers, and we’re proud to be home to the world’s largest open source community. With 50 million developers and millions more open source projects, GitHub has become the go-to place to collaborate and build software together."
}]

const [activeIdx, setactiveIdx] = useState(null);

const handleClick = (idx)=>{
  setactiveIdx(prevIndex =>(prevIndex===idx? null:idx))
}

  return (
    <div className='h-screen bg-gray-900 text-white'>
      {items.map((item, idx)=>(
         <AccordianItem 
           key={idx}
           question={item.title}
           answer={item.content}
           isOpen={activeIdx===idx}
           onClick={()=>handleClick(idx)}
           />
      ))}
      </div>
  )
}

export default App
