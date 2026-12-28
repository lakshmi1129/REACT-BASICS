// function based component
// rfce- react functional component element
import React from 'react'
import useFetch from '../hooks/useFetch';

function About() {

  const apiResult = useFetch("https://jsonplaceholder.typicode.com/users")
  console.log(apiResult);
  


  const features = ["Component-Based Architecture",
  "JSX (JavaScript XML)",
  "Virtual DOM",
  "Declarative UI",
  "One-Way Data Binding",
  "Reusable Components",
  "Props",
  "State Management",
  "React Hooks",
  "Lifecycle Methods",
  "Event Handling",
  "Conditional Rendering",
  "List Rendering",
  "React Fragments",
  "React Router",
  "Context API",
  "React Forms",
  "Controlled Components",
  "Uncontrolled Components",
];

  return (
    <div className='container my-5'>
      <h1>React Features- add</h1>
      <ol>
        {
          features.map((value,index)=>(
            <li key={index}>{value}</li>
          ))
        }
      </ol>
    </div>
  )
}

export default About