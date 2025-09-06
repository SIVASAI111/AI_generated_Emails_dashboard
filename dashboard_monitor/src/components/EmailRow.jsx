// 
export default function EmailRow({ email, onClick, isSelected }) {
  const badgeColor =
    email.sentiment === "Positive"
      ? "bg-green-100 text-green-700"
      : email.sentiment === "Negative"
      ? "bg-red-100 text-red-700"
      : "bg-gray-100 text-gray-700";

  const priorityColor =
    email.priority === "Urgent"
      ? "bg-orange-100 text-orange-700"
      : email.priority === "Not urgent"
      ? "bg-gray-100 text-pink-700"
      : "bg-gray-100 text-pink-700";

  return (
    <tr
      className={`border-b cursor-pointer hover:bg-gray-100 ${
        isSelected ? "bg-blue-50" : ""
      }`}
      onClick={onClick}
    >
      <td className="py-2">{email.sender}</td>
      <td>{email.subject}</td>
      <td>
        <span className={`px-2 py-1 rounded ${badgeColor}`}>
          {email.sentiment || "N/A"}
        </span>
      </td>
      <td>
        <span className={`px-2 py-1 rounded ${priorityColor}`}>
          {email.priority || "N/A"}
        </span>
      </td>
    </tr>
  );
}
