"use client";
import React, { useState } from "react";
import { Button } from "@nextui-org/react";
const ranchiDivisions = {
  Hazaribagh: {
    Hazaribagh: {
      Hazaribagh: ["Hazaribagh (Rural)", "Hazaribagh (Urban)", "KATKAMSANDI"],
      Chatra: ["Chatra North", "Chatra South"],
      Barhi: ["BARKATTA", "CHOUPARAN"],
    },
    Koderma: {
      Koderma: ["Koderma", "JUMRITILLIYA", "Domchanch"],
    },
    Ramgarh: {
      Ramgarh: ["Gola", "Ramgarh"],
      Kujju: ["Bhurkunda", "Kujju"],
    },
  },
  Medninagar: {
    Daltonganj: {
      Daltonganj: ["Daltonganj (Rural)", "Daltonganj (Urban)"],
      Chatarpur: ["CHATARPUR", "JAPLA"],
      Latehar: ["Latehar"],
      Latehar: ["Barwadih"],
    },
    Garhwa: {
      "Garhwa I": ["Garhwa I", "Garhwa II"],
      "Garhwa II": ["Nagar Utari"],
    },
  },
};

export default function RMC() {
  const [selections, setSelections] = useState({
    region: "",
    circle: "",
    division: "",
    subdivision: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setSelections((prevSelections) => {
      const newSelections = { ...prevSelections, [name]: value };

      // Reset dependent selections
      if (name === "region") {
        newSelections.circle = "";
        newSelections.division = "";
        newSelections.subdivision = "";
      } else if (name === "circle") {
        newSelections.division = "";
        newSelections.subdivision = "";
      } else if (name === "division") {
        newSelections.subdivision = "";
      }

      return newSelections;
    });
  };

  const { region, circle, division, subdivision } = selections;

  return (
    <div className="text-center font-bold text-black">
      <p className="text-xl">This is Ranchi Municipal Corporation Page</p>
      <div className="my-4 flex items-center gap-8 justify-center">
        <div className="flex items-center gap-8 justify-evenly">
          <label className="flex gap-2 items-center">
            <span className="text-gray-700">Region:</span>
            <select
              name="region"
              value={region}
              onChange={handleChange}
              className="form-select p-3 px-6 rounded-lg block w-full"
            >
              <option value="">Select Region</option>
              {Object.keys(ranchiDivisions).map((region) => (
                <option key={region} value={region}>
                  {region}
                </option>
              ))}
            </select>
          </label>

          {region && (
            <label className="flex gap-2 items-center">
              <span className="text-gray-700">Circle:</span>
              <select
                name="circle"
                value={circle}
                onChange={handleChange}
                className="form-select p-3 px-6 rounded-lg block w-full"
              >
                <option value="">Select Circle</option>
                {Object.keys(ranchiDivisions[region]).map((circle) => (
                  <option key={circle} value={circle}>
                    {circle}
                  </option>
                ))}
              </select>
            </label>
          )}

          {circle && (
            <label className="flex gap-2 items-center">
              <span className="text-gray-700">Division:</span>
              <select
                name="division"
                value={division}
                onChange={handleChange}
                className="form-select p-3 px-6 rounded-lg block w-full"
              >
                <option value="">Select Division</option>
                {Object.keys(ranchiDivisions[region][circle]).map(
                  (division) => (
                    <option key={division} value={division}>
                      {division}
                    </option>
                  )
                )}
              </select>
            </label>
          )}

          {division && (
            <label className="flex gap-2 items-center">
              <span className="text-gray-700">Subdivision:</span>
              <select
                name="subdivision"
                value={subdivision}
                onChange={handleChange}
                className="form-select p-3 px-6 rounded-lg block w-full"
              >
                <option value="">Select Subdivision</option>
                {ranchiDivisions[region][circle][division].map(
                  (subdivision) => (
                    <option key={subdivision} value={subdivision}>
                      {subdivision}
                    </option>
                  )
                )}
              </select>
            </label>
          )}
        </div>
        <Button color="primary">Submit</Button>
      </div>
    </div>
  );
}
