import React from "react";
import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addToPastes } from "../redux/pasteSlice";

const Home = () => {
  const [title, setTitle] = useState("");
  const [value, setValue] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const dispatch = useDispatch();

  function createPaste() {
    console.log("Create Pasete clicked");

    const paste = {
      title: title,
      value: value,
      _id: pasteId || Date.now().toString(36),
      createdAt: new Date().toISOString(),
    };
    if (pasteId) {
      // dispatch(updateToPastes(paste)); // update existing
    } else {
      dispatch(addToPastes(paste)); // create new
    }
    setTitle("");
    setValue("");
    setSearchParams({});
  }

  return (
    <div className="min-h-screen px-10 py-5 text-white bg-gray-500 h-full  flex flex-col">
      Home
      <div className="flex gap-2">
        <input
          className="text-black flex-1 border border-solid rounded-md bg-gray-300 px-3 py-1 outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
          type="text"
          placeholder="Enter title here"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <button className=" btn" onClick={createPaste}>
          {pasteId ? "Update Paste" : "Create Paste"}
        </button>
      </div>
      <br />
      <textarea
        value={value}
        onChange={(e) => {
          setValue(e.target.value);
        }}
        rows={30}
        className="w-full mt-4 h-40 text-black border rounded-md bg-gray-300 
             px-3 py-2 outline-none 
             focus:border-blue-500 focus:ring-2 focus:ring-blue-200"
        placeholder="Enter your paste content..."
      />
    </div>
  );
};

export default Home;
