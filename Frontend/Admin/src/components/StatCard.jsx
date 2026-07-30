import { FaArrowUp } from "react-icons/fa";

function StatCard({ title, value, icon, change, color }) {
  const colors = {
    purple: "bg-purple-100 text-purple-700",
    blue: "bg-blue-100 text-blue-700",
    green: "bg-green-100 text-green-700",
    orange: "bg-orange-100 text-orange-700",
  };

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition-all duration-300">

      <div className="flex justify-between items-center">

        <div>

          <p className="text-gray-500 text-base">
            {title}
          </p>

          <h2 className="text-4xl font-bold mt-3">
            {value}
          </h2>

          <div className="flex items-center gap-2 mt-4 text-green-600 font-semibold">

            <FaArrowUp />

            <span>{change}</span>

          </div>

        </div>

        <div
          className={`w-20 h-20 rounded-2xl flex items-center justify-center text-4xl ${colors[color]}`}
        >
          {icon}
        </div>

      </div>

    </div>
  );
}

export default StatCard;