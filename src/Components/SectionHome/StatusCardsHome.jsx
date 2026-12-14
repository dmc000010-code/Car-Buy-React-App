import {
  AiFillCar,
  AiOutlineShoppingCart,
  AiOutlineIdcard,
  AiFillHeart,
} from "react-icons/ai";

const colorStyles = {
  blue: {
    card: "bg-blue-50 border-blue-200 hover:border-blue-300",
    icon: "text-blue-600 bg-blue-100",
    count: "text-blue-950",
    info: "text-blue-700",
  },
  green: {
    card: "bg-emerald-50 border-emerald-200 hover:border-emerald-300",
    icon: "text-emerald-600 bg-emerald-100",
    count: "text-emerald-950",
    info: "text-emerald-700",
  },
  rose: {
    card: "bg-rose-50 border-rose-200 hover:border-rose-300",
    icon: "text-rose-600 bg-rose-100",
    count: "text-rose-950",
    info: "text-rose-700",
  },
  purple: {
    card: "bg-purple-50 border-purple-200 hover:border-purple-300",
    icon: "text-purple-600 bg-purple-100",
    count: "text-purple-950",
    info: "text-purple-700",
  },
};

function StatusCardsHome() {
  const statusCardObj = [
    {
      id: 1,
      icon: AiFillCar,
      color: "blue",
      count: 120,
      info: "Available Cars",
    },
    {
      id: 2,
      icon: AiOutlineShoppingCart,
      color: "green",
      count: 2,
      info: "My Purchases",
    },
    {
      id: 3,
      icon: AiOutlineIdcard,
      color: "purple",
      count: 1,
      info: "Active Loans",
    },
    {
      id: 4,
      icon: AiFillHeart,
      color: "rose",
      count: 6,
      info: "Favourites",
    },
  ];

  return (
    <aside className="w-full mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {statusCardObj.map((obj) => {

        const styles = colorStyles[obj.color];
        const IconComp = obj.icon;

        return (
          <div
            key={obj.id}
            className={`${styles.card} border rounded-xl p-4 transition-all duration-200 hover:shadow-md flex items-center`}
          >
            <div
              className={`${styles.icon} text-3xl p-3 rounded-full flex items-center justify-center`}
            >
              <IconComp />
            </div>
            <div className="flex flex-col ml-4">
              <h2 className={`text-2xl font-bold ${styles.count}`}>
                {obj.count}
              </h2>
              <p className={`text-sm font-medium ${styles.info}`}>{obj.info}</p>
            </div>
          </div>
        );
      })}
    </aside>
  );
}

export default StatusCardsHome;
