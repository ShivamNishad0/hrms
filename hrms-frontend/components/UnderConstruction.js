import React from "react";
import { MdConstruction } from "react-icons/md";

export default function UnderConstruction() {
  return (
    <div className="flex flex-col items-center justify-center h-full bg-zinc-200 dark:bg-zinc-800">
      <MdConstruction size={200} />
      <h1 className="text-3xl font-bold text-zinc-700 dark:text-zinc-300 mb-4">
        Under Construction
      </h1>
      <p className="text-lg text-zinc-600 dark:text-zinc-400 text-center max-w-md px-4">
        This page is currently under construction. Please check back later.
      </p>
    </div>
  );
}
