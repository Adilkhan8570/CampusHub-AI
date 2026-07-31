import {
  FaBookOpen,
  FaHeart,
  FaBookmark,
  FaDownload,
} from "react-icons/fa";

const StatsCards = ({ notes }) => {
  const totalNotes = notes?.length || 0;

  const cards = [
    {
      title: "Total Notes",
      value: totalNotes,
      icon: <FaBookOpen />,
      bg: "bg-blue-600",
    },
    {
      title: "Likes",
      value: "0",
      icon: <FaHeart />,
      bg: "bg-red-500",
    },
    {
      title: "Bookmarks",
      value: "0",
      icon: <FaBookmark />,
      bg: "bg-yellow-500",
    },
    {
      title: "Downloads",
      value: "0",
      icon: <FaDownload />,
      bg: "bg-green-600",
    },
  ];

  return (
    <div className="grid
grid-cols-1
sm:grid-cols-2
lg:grid-cols-2
xl:grid-cols-4
gap-6
mt-8">
      {cards.map((card) => (
        <div
          key={card.title}
          className="bg-white rounded-3xl shadow-lg p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300"
        >
          <div className="flex justify-between items-center">
            <div>
              <p className="text-gray-500 text-sm">{card.title}</p>

              <h2 className="text-3xl font-bold mt-2">
                {card.value}
              </h2>
            </div>

            <div
              className={`${card.bg} h-16 w-16 rounded-2xl flex items-center justify-center text-white text-2xl`}
            >
              {card.icon}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default StatsCards;