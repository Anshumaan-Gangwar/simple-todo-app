import React, { useState } from "react";
import Note from "./components/Note";

const App = () => {
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [todos, setTodos] = useState<{ title: string; details: string }[]>([]);

  const submitHandler = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const newTodos = [...todos, { title, details }];
    setTodos(newTodos);
    setTitle("");
    setDetails("");
  };

  return (
  <div className="flex flex-col lg:flex-row h-screen gap-4 bg-green-100 p-4">
    {/* Form section */}
    <div className="w-full lg:w-1/2 p-2 lg:p-4">
      <form
        onSubmit={(e) => submitHandler(e)}
        className="flex flex-col gap-4 bg-white p-6 rounded-2xl shadow-md w-full"
      >
        <h2 className="text-2xl font-semibold text-gray-700 mb-2">
          Add New Note
        </h2>

        {/* Title input */}
        <input
          type="text"
          value={title}
          onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
            setTitle(e.target.value)
          }
          placeholder="Enter title"
          className="border-2 border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
        />

        {/* Details textarea */}
        <textarea
          value={details}
          onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) =>
            setDetails(e.target.value)
          }
          placeholder="Enter details"
          className="border-2 border-gray-300 rounded-lg p-3 h-32 resize-none focus:outline-none focus:ring-2 focus:ring-yellow-400 transition"
        ></textarea>

        {/* Submit button */}
        <button
          type="submit"
          className="bg-yellow-400 hover:bg-yellow-500 text-white font-semibold py-3 rounded-lg transition-colors shadow-md"
        >
          Submit
        </button>
      </form>
    </div>

    {/* Todos section */}
    <div className="w-full lg:w-1/2 border-t lg:border-t-0 lg:border-l-2 px-4 lg:px-8 py-4 max-h-screen overflow-y-auto">
      <h1 className="text-3xl md:text-4xl flex justify-center underline mb-6 md:mb-10">
        Your Todos
      </h1>
      <div className="flex flex-wrap gap-4 mt-4 justify-center lg:justify-start">
        {todos.map((todo, index) => (
          <Note
            key={index}
            title={todo.title}
            details={todo.details}
            index={index}
            todos = {todos}
            setTodos = {setTodos}
          />
        ))}
      </div>
    </div>
  </div>
);
};

export default App;
