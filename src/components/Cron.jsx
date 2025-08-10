// import React, { useState, useEffect } from "react";
// import cronstrue from "cronstrue";

// export default function CronBuilder({ cron, setCron }) {
//   const [mode, setMode] = useState("custom"); // daily, weekly, monthly, date, custom
//   const [startTime, setStartTime] = useState("");
//   const [endTime, setEndTime] = useState("");
//   const [interval, setInterval] = useState("");
//   const [specificTimes, setSpecificTimes] = useState([]);
//   const [newSpecificTime, setNewSpecificTime] = useState("");
// //   const [selectedDays, setSelectedDays] = useState([]); // for weekly
//   const [monthDays, setMonthDays] = useState([]); // for monthly
//   const [specificDate, setSpecificDate] = useState(""); // for date

//   const weekDaysMap = [
//     { label: "Sun", value: "0" },
//     { label: "Mon", value: "1" },
//     { label: "Tue", value: "2" },
//     { label: "Wed", value: "3" },
//     { label: "Thu", value: "4" },
//     { label: "Fri", value: "5" },
//     { label: "Sat", value: "6" },
//   ];

//   const toggleSelectedDay = (day) => {
//     setSelectedDays((prev) =>
//       prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
//     );
//   };

//   const toggleMonthDay = (day) => {
//     setMonthDays((prev) =>
//       prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
//     );
//   };

//   const handleAddSpecificTime = () => {
//     if (newSpecificTime && !specificTimes.includes(newSpecificTime)) {
//       setSpecificTimes([...specificTimes, newSpecificTime]);
//       setNewSpecificTime("");
//     }
//   };

//   const handleRemoveSpecificTime = (time) => {
//     setSpecificTimes(specificTimes.filter((t) => t !== time));
//   };

// //   // Generate cron expression
// //   const generateCron = () => {
// //     // Daily
// //     if (mode === "daily" && specificTimes.length > 0) {
// //       const minutes = specificTimes.map((t) => t.split(":")[1]).join(",");
// //       const hours = specificTimes.map((t) => t.split(":")[0]).join(",");
// //       return `${minutes} ${hours} * * *`;
// //     }

// //     // Weekly
// //     if (
// //       mode === "weekly" &&
// //       specificTimes.length > 0 &&
// //       selectedDays.length > 0
// //     ) {
// //       const minutes = specificTimes.map((t) => t.split(":")[1]).join(",");
// //       const hours = specificTimes.map((t) => t.split(":")[0]).join(",");
// //       return `${minutes} ${hours} * * ${selectedDays.join(",")}`;
// //     }

// //     // Monthly
// //     if (
// //       mode === "monthly" &&
// //       specificTimes.length > 0 &&
// //       monthDays.length > 0
// //     ) {
// //       const minutes = specificTimes.map((t) => t.split(":")[1]).join(",");
// //       const hours = specificTimes.map((t) => t.split(":")[0]).join(",");
// //       return `${minutes} ${hours} ${monthDays.join(",")} * *`;
// //     }

// //     // Specific date
// //     if (mode === "date" && specificDate && specificTimes.length > 0) {
// //       const dateObj = new Date(specificDate);
// //       const day = dateObj.getDate();
// //       const month = dateObj.getMonth() + 1;
// //       const minutes = specificTimes.map((t) => t.split(":")[1]).join(",");
// //       const hours = specificTimes.map((t) => t.split(":")[0]).join(",");
// //       return `${minutes} ${hours} ${day} ${month} *`;
// //     }

// //     // Custom interval
// //     if (mode === "custom") {
// //       if (specificTimes.length > 0) {
// //         const minutes = specificTimes.map((t) => t.split(":")[1]).join(",");
// //         const hours = specificTimes.map((t) => t.split(":")[0]).join(",");
// //         return `${minutes} ${hours} * * *`;
// //       }
// //       if (interval && startTime && endTime) {
// //         const startHour = parseInt(startTime.split(":")[0], 10);
// //         const endHour = parseInt(endTime.split(":")[0], 10);
// //         return `0 ${startHour}-${endHour}/${interval} * * *`;
//       }
//       if (interval) {
//         return `*/${interval} * * * *`;
//       }
//     }

//     return "* * * * *"; // default every minute
//   };

//   // Update cron in parent whenever inputs change
//   useEffect(() => {
//     setCron(generateCron());
//   }, [
//     mode,
//     startTime,
//     endTime,
//     interval,
//     specificTimes,
//     selectedDays,
//     monthDays,
//     specificDate,
//     generateCron,
//   ]);

// //   let description;
// //   try {
// //     description = cronstrue.toString(cron);
// //   } catch {
// //     description = "Invalid cron expression";
// //   }

// //   return (
// //     <div className="bg-white rounded-2xl shadow-xl p-6 w-full">
// //       <h2 className="text-2xl font-bold text-gray-800 mb-6">
// //         🕒 Cron Expression Builder
// //       </h2>

// //       {/* Mode Selector */}
// //       <div className="mb-5">
// //         <label className="block text-gray-600 mb-1">Frequency</label>
// //         <select
// //           value={mode}
// //           onChange={(e) => setMode(e.target.value)}
// //           className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
// //         >
// //           <option value="daily">Daily</option>
// //           <option value="weekly">Weekly</option>
// //           <option value="monthly">Monthly</option>
// //           <option value="date">Specific Date</option>
// //           <option value="custom">Custom Interval</option>
// //         </select>
// //       </div>

// //       {/* Specific times for most modes */}
// //       {["daily", "weekly", "monthly", "date", "custom"].includes(mode) && (
// //         <div className="mb-5">
// //           <label className="block text-gray-600 mb-1">Specific Times</label>
// //           <div className="flex gap-2">
// //             <input
// //               type="time"
// //               value={newSpecificTime}
// //               onChange={(e) => setNewSpecificTime(e.target.value)}
// //               className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
// //             />
// //             <button
// //               type="button"
// //               onClick={handleAddSpecificTime}
// //               className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg shadow"
// //             >
// //               Add
// //             </button>
// //           </div>
// //           {specificTimes.length > 0 && (
// //             <div className="mt-3 flex flex-wrap gap-2">
// //               {specificTimes.map((time) => (
// //                 <span
// //                   key={time}
// //                   className="bg-gray-200 px-3 py-1 rounded-full flex items-center gap-2 text-sm"
// //                 >
// //                   {time}
// //                   <button
// //                     type="button"
// //                     onClick={() => handleRemoveSpecificTime(time)}
// //                     className="text-red-500 hover:text-red-700"
// //                   >
// //                     ✕
// //                   </button>
// //                 </span>
// //               ))}
// //             </div>
// //           )}
// //         </div>
// //       )}

// //       {/* Weekly days selector */}
// //       {mode === "weekly" && (
// //         <div className="mb-5">
// //           <label className="block text-gray-600 mb-1">Days of Week</label>
// //           <div className="flex flex-wrap gap-2">
// //             {weekDaysMap.map((d) => (
// //               <button
// //                 type="button"
// //                 key={d.value}
// //                 onClick={() => toggleSelectedDay(d.value)}
// //                 className={`px-3 py-1 rounded-full border ${
// //                   selectedDays.includes(d.value)
// //                     ? "bg-blue-500 text-white"
// //                     : "bg-gray-100"
// //                 }`}
// //               >
// //                 {d.label}
// //               </button>
// //             ))}
// //           </div>
// //         </div>
// //       )}

// //       {/* Monthly days selector */}
// //       {mode === "monthly" && (
// //         <div className="mb-5">
// //           <label className="block text-gray-600 mb-1">Days of Month</label>
// //           <div className="flex flex-wrap gap-2">
// //             {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
// //               <button
// //                 type="button"
// //                 key={day}
// //                 onClick={() => toggleMonthDay(day)}
// //                 className={`px-3 py-1 rounded-full border text-sm ${
// //                   monthDays.includes(day)
// //                     ? "bg-blue-500 text-white"
// //                     : "bg-gray-100"
// //                 }`}
// //               >
// //                 {day}
// //               </button>
// //             ))}
// //           </div>
// //         </div>
// //       )}

// //       {/* Specific date */}
// //       {mode === "date" && (
// //         <div className="mb-5">
// //           <label className="block text-gray-600 mb-1">Date</label>
// //           <input
// //             type="date"
// //             value={specificDate}
// //             onChange={(e) => setSpecificDate(e.target.value)}
// //             className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
// //           />
// //         </div>
// //       )}

// //       {/* Custom interval */}
// //       {mode === "custom" && (
// //         <>
// //           <div className="grid grid-cols-2 gap-4 mb-5">
// //             <div>
// //               <label className="block text-gray-600 mb-1">Start Time</label>
// //               <input
// //                 type="time"
// //                 value={startTime}
// //                 onChange={(e) => setStartTime(e.target.value)}
// //                 className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
// //               />
// //             </div>
// //             <div>
// //               <label className="block text-gray-600 mb-1">End Time</label>
// //               <input
// //                 type="time"
// //                 value={endTime}
// //                 onChange={(e) => setEndTime(e.target.value)}
// //                 className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
// //               />
// //             </div>
// //           </div>
// //           <div className="mb-5">
// //             <label className="block text-gray-600 mb-1">
// //               Interval (minutes)
// //             </label>
// //             <input
// //               type="number"
// //               min="1"
// //               value={interval}
// //               onChange={(e) => setInterval(e.target.value)}
// //               placeholder="e.g. 5"
// //               className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-400 outline-none"
// //             />
// //           </div>
// //         </>
// //       )}

// //       {/* Output */}
// //       <div className="mt-6 p-4 bg-gray-50 border border-gray-200 rounded-xl">
// //         <div className="mb-1 text-sm text-gray-500">Cron Expression</div>
// //         <div className="font-mono text-lg text-gray-800">{cron}</div>
// //         <div className="mt-2 text-gray-700">
// //           <strong>Meaning:</strong> {description}
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }
