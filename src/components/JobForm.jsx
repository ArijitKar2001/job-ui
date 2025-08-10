"use client";
import React, { useState, useEffect } from "react";
import cronstrue from "cronstrue";

export default function MyForm() {
  // First section
  const [cron, setCron] = useState("* * * * *");
  const [jobName, setJobName] = useState("");
  const [clientName, setClientName] = useState("");
  const [emailReci, setEmailReci] = useState("");

  // Second section
  const [mode, setMode] = useState("custom");
  const [startTime, setStartTime] = useState("");
  const [endTime, setEndTime] = useState("");
  const [interval, setInterval] = useState("");
  const [specificTimes, setSpecificTimes] = useState([]);
  const [newSpecificTime, setNewSpecificTime] = useState("");
  const [selectedDays, setSelectedDays] = useState([]);
  const [monthDays, setMonthDays] = useState([]);
  const [specificDate, setSpecificDate] = useState("");

  // Third section (Database)
  const [event, setEvent] = useState("");
  const [dbUrl, setDbUrl] = useState("");
  const [dbUser, setDbUser] = useState("");
  const [dbPass, setDbPass] = useState("");
  const [dbDriver, setDbDriver] = useState("Postgresql");
  const [dbQuery, setDbQuery] = useState("");

  // Transfer section
  const [transferType, setTransferType] = useState("FTP");
  const [transferDetails, setTransferDetails] = useState({
    // FTP/SFTP details
    host: "",
    port: "",
    user: "",
    password: "",
    path: "",
    // S3 details
    accessKey: "",
    secretKey: "",
    bucketName: "",
    region: "",
    keyName: "",
  });

  const weekDaysMap = [
    { label: "Sun", value: "0" },
    { label: "Mon", value: "1" },
    { label: "Tue", value: "2" },
    { label: "Wed", value: "3" },
    { label: "Thu", value: "4" },
    { label: "Fri", value: "5" },
    { label: "Sat", value: "6" },
  ];

  const toggleSelectedDay = (day) => {
    setSelectedDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const toggleMonthDay = (day) => {
    setMonthDays((prev) =>
      prev.includes(day) ? prev.filter((d) => d !== day) : [...prev, day]
    );
  };

  const handleAddSpecificTime = () => {
    if (newSpecificTime && !specificTimes.includes(newSpecificTime)) {
      setSpecificTimes([...specificTimes, newSpecificTime]);
      setNewSpecificTime("");
    }
  };

  const handleRemoveSpecificTime = (time) => {
    setSpecificTimes(specificTimes.filter((t) => t !== time));
  };

  const generateCron = React.useCallback(() => {
    if (mode === "daily" && specificTimes.length > 0) {
      const minutes = specificTimes.map((t) => t.split(":")[1]).join(",");
      const hours = specificTimes.map((t) => t.split(":")[0]).join(",");
      return `${minutes} ${hours} * * *`;
    }
    if (
      mode === "weekly" &&
      specificTimes.length > 0 &&
      selectedDays.length > 0
    ) {
      const minutes = specificTimes.map((t) => t.split(":")[1]).join(",");
      const hours = specificTimes.map((t) => t.split(":")[0]).join(",");
      return `${minutes} ${hours} * * ${selectedDays.join(",")}`;
    }
    if (
      mode === "monthly" &&
      specificTimes.length > 0 &&
      monthDays.length > 0
    ) {
      const minutes = specificTimes.map((t) => t.split(":")[1]).join(",");
      const hours = specificTimes.map((t) => t.split(":")[0]).join(",");
      return `${minutes} ${hours} ${monthDays.join(",")} * *`;
    }
    if (mode === "date" && specificDate && specificTimes.length > 0) {
      const dateObj = new Date(specificDate);
      const day = dateObj.getDate();
      const month = dateObj.getMonth() + 1;
      const minutes = specificTimes.map((t) => t.split(":")[1]).join(",");
      const hours = specificTimes.map((t) => t.split(":")[0]).join(",");
      return `${minutes} ${hours} ${day} ${month} *`;
    }
    if (mode === "custom") {
      if (specificTimes.length > 0) {
        const minutes = specificTimes.map((t) => t.split(":")[1]).join(",");
        const hours = specificTimes.map((t) => t.split(":")[0]).join(",");
        return `${minutes} ${hours} * * *`;
      }
      if (interval && startTime && endTime) {
        const startHour = parseInt(startTime.split(":")[0], 10);
        const endHour = parseInt(endTime.split(":")[0], 10);
        return `0 ${startHour}-${endHour}/${interval} * * *`;
      }
      if (interval) {
        return `*/${interval} * * * *`;
      }
    }
    return "* * * * *";
  }, [
    mode,
    startTime,
    endTime,
    interval,
    specificTimes,
    selectedDays,
    monthDays,
    specificDate,
  ]);

  useEffect(() => {
    setCron(generateCron());
  }, [
    mode,
    startTime,
    endTime,
    interval,
    specificTimes,
    selectedDays,
    monthDays,
    specificDate,
    generateCron,
  ]);

  let description;
  try {
    description = cronstrue.toString(cron);
  } catch {
    description = "Invalid cron expression";
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log({
      jobName,
      clientName,
      emailReci,
      cron,
      description,
      event,
      dbUrl,
      dbUser,
      dbPass,
      dbDriver,
      dbQuery,
    });
  };

  return (
    <form onSubmit={handleSubmit} className="max-w-5xl mx-auto space-y-8 py-8">
      {/* Job Info */}
      <section className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          📋 Job Details
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Job Name
            </label>
            <input
              type="text"
              value={jobName}
              onChange={(e) => setJobName(e.target.value)}
              placeholder="Enter job name"
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Client Name
            </label>
            <input
              type="text"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              placeholder="Enter client name"
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Email Recipient
            </label>
            <input
              type="email"
              value={emailReci}
              onChange={(e) => setEmailReci(e.target.value)}
              placeholder="email@example.com"
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition duration-150"
              required
            />
          </div>
        </div>
      </section>

      {/* Cron Builder */}
      <section className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-800">
            🕒 Schedule Configuration
          </h2>
          <div className="px-4 py-2 bg-blue-50 rounded-lg">
            <span className="text-sm font-medium text-blue-700">
              {description}
            </span>
          </div>
        </div>

        <div className="space-y-6">
          {/* Schedule Type Selection */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
            {["daily", "weekly", "monthly", "date", "custom"].map((type) => (
              <button
                key={type}
                type="button"
                onClick={() => setMode(type)}
                className={`px-4 py-2 rounded-lg capitalize font-medium transition-all duration-200 ${
                  mode === type
                    ? "bg-blue-500 text-white shadow-md"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                {type}
              </button>
            ))}
          </div>

          {/* Time Selection */}
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <input
                type="time"
                value={newSpecificTime}
                onChange={(e) => setNewSpecificTime(e.target.value)}
                className="px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
              <button
                type="button"
                onClick={handleAddSpecificTime}
                className="px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors"
              >
                Add Time
              </button>
            </div>

            {/* Selected Times */}
            <div className="flex flex-wrap gap-2">
              {specificTimes.map((time) => (
                <div
                  key={time}
                  className="inline-flex items-center px-3 py-1 bg-blue-100 text-blue-800 rounded-full"
                >
                  <span>{time}</span>
                  <button
                    type="button"
                    onClick={() => handleRemoveSpecificTime(time)}
                    className="ml-2 text-blue-600 hover:text-blue-800"
                  >
                    ×
                  </button>
                </div>
              ))}
            </div>
          </div>

          {/* Mode Specific Options */}
          {mode === "weekly" && (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Select Days
              </label>
              <div className="flex flex-wrap gap-2">
                {weekDaysMap.map((day) => (
                  <button
                    key={day.value}
                    type="button"
                    onClick={() => toggleSelectedDay(day.value)}
                    className={`px-3 py-1 rounded-full ${
                      selectedDays.includes(day.value)
                        ? "bg-blue-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {day.label}
                  </button>
                ))}
              </div>
            </div>
          )}

          {mode === "monthly" && (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Select Days of Month
              </label>
              <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 31 }, (_, i) => i + 1).map((day) => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => toggleMonthDay(day)}
                    className={`p-2 rounded-lg text-center ${
                      monthDays.includes(day)
                        ? "bg-blue-500 text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {day}
                  </button>
                ))}
              </div>
            </div>
          )}

          {mode === "date" && (
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Select Date
              </label>
              <input
                type="date"
                value={specificDate}
                onChange={(e) => setSpecificDate(e.target.value)}
                className="px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          )}

          {mode === "custom" && (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Interval (minutes)
                </label>
                <input
                  type="number"
                  value={interval}
                  onChange={(e) => setInterval(e.target.value)}
                  placeholder="Enter interval"
                  className="px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  Start Time
                </label>
                <input
                  type="time"
                  value={startTime}
                  onChange={(e) => setStartTime(e.target.value)}
                  className="px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-medium text-gray-700">
                  End Time
                </label>
                <input
                  type="time"
                  value={endTime}
                  onChange={(e) => setEndTime(e.target.value)}
                  className="px-4 py-2 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Database Configuration */}
      <section className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
        <h2 className="text-2xl font-semibold text-gray-800 mb-6">
          🗄️ Database Configuration
        </h2>
        <div className="space-y-6">
          {/* Event Selection */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Event Type
            </label>
            <select
              value={event}
              onChange={(e) => setEvent(e.target.value)}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Select Event Type</option>
              <option value="query">Database Query</option>
              <option value="procedure">Stored Procedure</option>
            </select>
          </div>

          {/* Database Connection */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Database URL
              </label>
              <input
                type="text"
                value={dbUrl}
                onChange={(e) => setDbUrl(e.target.value)}
                placeholder="jdbc:postgresql://localhost:5432/db"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Database Driver
              </label>
              <select
                value={dbDriver}
                onChange={(e) => setDbDriver(e.target.value)}
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="Postgresql">PostgreSQL</option>
                <option value="MySQL">MySQL</option>
                <option value="Oracle">Oracle</option>
                <option value="SQLServer">SQL Server</option>
              </select>
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Username
              </label>
              <input
                type="text"
                value={dbUser}
                onChange={(e) => setDbUser(e.target.value)}
                placeholder="Database username"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
            <div className="space-y-2">
              <label className="block text-sm font-medium text-gray-700">
                Password
              </label>
              <input
                type="password"
                value={dbPass}
                onChange={(e) => setDbPass(e.target.value)}
                placeholder="Database password"
                className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          </div>

          {/* Query/Procedure Input */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              {event === "procedure" ? "Stored Procedure" : "SQL Query"}
            </label>
            <textarea
              value={dbQuery}
              onChange={(e) => setDbQuery(e.target.value)}
              placeholder={
                event === "procedure"
                  ? "Enter stored procedure name"
                  : "Enter SQL query"
              }
              rows={4}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>
      </section>

      {/* Transfer Configuration */}
      <section className="bg-white p-6 rounded-lg shadow-md space-y-6 my-4">
        <div className="flex items-center gap-2">
          <h2 className="text-xl font-semibold">📤 Transfer Configuration</h2>
        </div>

        <div className="space-y-6">
          {/* Transfer Type */}
          <div className="space-y-2">
            <label className="block text-sm font-medium text-gray-700">
              Transfer Type
            </label>
            <select
              value={transferType}
              onChange={(e) => setTransferType(e.target.value)}
              className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="FTP">FTP</option>
              <option value="SFTP">SFTP</option>
              <option value="S3">S3</option>
            </select>
          </div>

          {/* Transfer Details */}
          <div className="bg-white p-6 rounded-lg shadow-md space-y-6 my-4">
            {transferType !== "S3" ? (
              /* FTP/SFTP Details */
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Host
                    </label>
                    <input
                      type="text"
                      value={transferDetails.host}
                      onChange={(e) =>
                        setTransferDetails((prev) => ({
                          ...prev,
                          host: e.target.value,
                        }))
                      }
                      placeholder="Hostname or IP"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Port
                    </label>
                    <input
                      type="text"
                      value={transferDetails.port}
                      onChange={(e) =>
                        setTransferDetails((prev) => ({
                          ...prev,
                          port: e.target.value,
                        }))
                      }
                      placeholder="Port number"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Username
                    </label>
                    <input
                      type="text"
                      value={transferDetails.user}
                      onChange={(e) =>
                        setTransferDetails((prev) => ({
                          ...prev,
                          user: e.target.value,
                        }))
                      }
                      placeholder="Username"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Password
                    </label>
                    <input
                      type="password"
                      value={transferDetails.password}
                      onChange={(e) =>
                        setTransferDetails((prev) => ({
                          ...prev,
                          password: e.target.value,
                        }))
                      }
                      placeholder="Password"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Remote Path
                  </label>
                  <input
                    type="text"
                    value={transferDetails.path}
                    onChange={(e) =>
                      setTransferDetails((prev) => ({
                        ...prev,
                        path: e.target.value,
                      }))
                    }
                    placeholder="/path/to/remote/directory"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </>
            ) : (
              /* S3 Details */
              <>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Access Key
                    </label>
                    <input
                      type="text"
                      value={transferDetails.accessKey}
                      onChange={(e) =>
                        setTransferDetails((prev) => ({
                          ...prev,
                          accessKey: e.target.value,
                        }))
                      }
                      placeholder="AWS Access Key"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Secret Key
                    </label>
                    <input
                      type="password"
                      value={transferDetails.secretKey}
                      onChange={(e) =>
                        setTransferDetails((prev) => ({
                          ...prev,
                          secretKey: e.target.value,
                        }))
                      }
                      placeholder="AWS Secret Key"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Bucket Name
                    </label>
                    <input
                      type="text"
                      value={transferDetails.bucketName}
                      onChange={(e) =>
                        setTransferDetails((prev) => ({
                          ...prev,
                          bucketName: e.target.value,
                        }))
                      }
                      placeholder="S3 bucket name"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-medium text-gray-700">
                      Region
                    </label>
                    <input
                      type="text"
                      value={transferDetails.region}
                      onChange={(e) =>
                        setTransferDetails((prev) => ({
                          ...prev,
                          region: e.target.value,
                        }))
                      }
                      placeholder="e.g., us-east-1"
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-gray-700">
                    Key Name (Path)
                  </label>
                  <input
                    type="text"
                    value={transferDetails.keyName}
                    onChange={(e) =>
                      setTransferDetails((prev) => ({
                        ...prev,
                        keyName: e.target.value,
                      }))
                    }
                    placeholder="path/to/object"
                    className="w-full px-4 py-2.5 bg-gray-50 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  />
                </div>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Submit Button */}
      <div className="flex justify-end">
        <button
          type="submit"
          className="px-6 py-3 bg-blue-600 text-white font-medium rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-all duration-200"
        >
          Create Job
        </button>
      </div>
    </form>
  );
}
