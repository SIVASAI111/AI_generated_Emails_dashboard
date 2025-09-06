
import { useEffect, useState } from "react";
import axios from "axios";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";
import StatCard from "./StatCard";
import EmailRow from "./EmailRow";

export default function Dashboard() {
  const [data, setData] = useState(null);
  const [selectedEmail, setSelectedEmail] = useState(null); // click state
  const [hoveredEmail, setHoveredEmail] = useState(null); // hover state

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get("http://localhost:4000/api/dashboard");
        console.log("📊 Dashboard API response:", res.data);
        setData(res.data);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  if (!data)
    return (
      <div>
        Loading...
        <div>⚠️ backend file not running plz check it once</div>
      </div>
    );

  const chartData = [
    { day: "Mon", emails: 12 },
    { day: "Tue", emails: 25 },
    { day: "Wed", emails: 20 },
    { day: "Thu", emails: 28 },
    { day: "Fri", emails: 35 },
    { day: "Sat", emails: 22 },
    { day: "Sun", emails: 27 },
  ];

  // which email's AI response to show (hover > default)
  const aiEmail = hoveredEmail || data.emails[0];

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <h1 className="text-2xl font-semibold">Support Dashboard</h1>

      {/* Analytics */}
      <div className="grid md:grid-cols-2 gap-4">
        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="font-medium mb-2">Analytics and Stats</h2>
          <div className="flex gap-2 mb-4">
            <span className="px-2 py-1 bg-green-100 text-green-700 rounded">Positive</span>
            <span className="px-2 py-1 bg-red-100 text-red-700 rounded">Negative</span>
            <span className="px-2 py-1 bg-orange-100 text-orange-700 rounded">Urgent</span>
            <span className="px-2 py-1 bg-gray-100 text-pink-700 rounded">Not Urgent</span>
          </div>
          <div className="flex gap-8">
            <StatCard label="Emails received (last 24h)" value={data?.stats?.totalEmails ?? 0} />
            <StatCard label="Emails resolved" value={data?.stats?.resolvedEmails ?? 0} />
            <StatCard label="Emails pending" value={data?.stats?.pendingEmails ?? 0} />
          </div>
        </div>

        {/* Chart */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="emails" stroke="#3b82f6" strokeWidth={2} dot />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Conditional rendering */}
      {!selectedEmail ? (
        <>
          {/* Filtered Emails */}
          <div className="bg-white p-4 rounded-2xl shadow">
  <h2 className="font-medium mb-2">Filtered Emails</h2>

  {/* Header */}
  <table className="w-full text-left text-sm table-fixed">
    <colgroup>
      <col className="w-1/4" />
      <col className="w-1/3" />
      <col className="w-1/6" />
      <col className="w-1/6" />
    </colgroup>
    <thead>
      <tr className="border-b">
        <th className="py-2">From</th>
        <th>Subject</th>
        <th>Sentiment</th>
        <th>Priority</th>
      </tr>
    </thead>
  </table>

  {/* Scrollable body */}
  <div className="overflow-y-auto max-h-45">
    <table className="w-full text-left text-sm table-fixed">
      <colgroup>
        <col className="w-1/4" />
        <col className="w-1/3" />
        <col className="w-1/6" />
        <col className="w-1/6" />
      </colgroup>
      <tbody>
        {data.emails
          .filter((email) => email.status !== "resolved")
          .map((email) => (
            <EmailRow
              key={email._id}
              email={email}
              onClick={() => setSelectedEmail(email)} // select
              onHover={() => setHoveredEmail(email)} // hover
              onLeave={() => setHoveredEmail(null)} // remove hover
            />
          ))}
      </tbody>
    </table>
  </div>
</div>

          {/* AI Response (dynamic on hover / default) */}
          <div className="bg-white p-4 rounded-2xl shadow">
            <h2 className="font-medium mb-2">AI-generated Response</h2>
            <textarea
              defaultValue={aiEmail?.aiResponse || "Thank you for reaching out."}
              className="w-full p-2 border rounded mb-2"
              rows={3}
            />
            <div className="flex gap-2">
              <button className="px-4 py-2 border rounded">Edit</button>
              <button className="px-4 py-2 bg-blue-500 text-white rounded">Send</button>
            </div>
          </div>
        </>
      ) : (
        // Full details when email clicked
        <div className="bg-white p-4 rounded-2xl shadow space-y-4">
          <button
            onClick={() => setSelectedEmail(null)}
            className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300"
          >
            ← Back
          </button>

          <h2 className="text-xl font-semibold">Email Details</h2>
          <p><b>From:</b> {selectedEmail.sender}</p>
          <p><b>Subject:</b> {selectedEmail.subject}</p>
          <p><b>Body:</b> {selectedEmail.body}</p>
          <p><b>Sentiment:</b> {selectedEmail.sentiment || "N/A"}</p>
          <p><b>Priority:</b> {selectedEmail.priority || "N/A"}</p>
          <p><b>Status:</b> {selectedEmail.status}</p>

          {/* AI Response */}
          <div>
            <h2 className="font-medium mb-2">AI-generated Response</h2>
            <textarea
              defaultValue={selectedEmail.aiResponse || "Thank you for reaching out."}
              className="w-full p-2 border rounded mb-2"
              rows={4}
            />
            <div className="flex gap-2">
              <button className="px-4 py-2 border rounded">Edit</button>
              <button className="px-4 py-2 bg-blue-500 text-white rounded">Send</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
