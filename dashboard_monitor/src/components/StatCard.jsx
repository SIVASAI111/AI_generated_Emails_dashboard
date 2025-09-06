export default function StatCard({ label, value }) {
return (
<div>
<p className="text-xl font-bold">{value}</p>
<p className="text-gray-500 text-sm">{label}</p>
</div>
);
}