import React from "react";
import 'remixicon/fonts/remixicon.css'

interface NoteProps {
  title: string;
  details: string;
  index: number; // used to number the note
  todos: { title: string; details: string }[];
  setTodos: React.Dispatch<
    React.SetStateAction<{ title: string; details: string }[]>
  >;
}



const Note: React.FC<NoteProps> = ({ title, details, index, setTodos }) => {

  const deleteTodo = (index: number) => {
    setTodos((prevTodos) => prevTodos.filter((_, i) => i !== index));
  };

  return (
    <div className="bg-yellow-200 w-64 h-60 rounded-2xl flex flex-col gap-2 p-4 shadow-md hover:shadow-lg transition-shadow duration-200">
      {/* Note header with number */}
      <div className="flex items-center justify-between">
        <h2 className="text-xl font-semibold">{title}</h2>
        <span className="text-gray-500 font-medium">#{index + 1}</span>
      </div>

      {/* Divider */}
      <hr className="border-gray-300 my-2" />

      {/* Note details */}
      <p className="text-gray-700 text-sm flex-1 overflow-hidden">
        {details}
      </p>
      <div onClick={() => deleteTodo(index)} className="text-2xl bg-amber-400 w-8 h87 rounded-full flex justify-center cursor-pointer">
        <i className="ri-delete-bin-line"></i>
      </div>
    </div>
  );
};

export default Note;
