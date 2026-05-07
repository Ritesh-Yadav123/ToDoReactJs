import Header from "./Components/Header.jsx";
import Input from "./Components/Input.jsx";
import Task from "./Components/Task.jsx";

const works = [
  {
    id: 1,
    task: "Buy Milk",
    date: "10/09/2026",
  },
  {
    id: 2,
    task: "Complete React Project",
    date: "12/09/2026",
  },
  {
    id: 3,
    task: "Learn Tailwind CSS",
    date: "15/09/2026",
  },
  {
    id: 4,
    task: "Practice DSA",
    date: "18/09/2026",
  },
  {
    id: 5,
    task: "Upload Video on Rittutech",
    date: "20/09/2026",
  },
  
];
const App = () => {
  return (
    <div className="flex w-full justify-center flex-col items-center">
      <Header />
      <Input />
      {works.map((item) => {
        return <Task task={item.task} date={item.date} />;
      })}
      {/* <Task task="go to school" date="10/06/2023" /> */}
    </div>
  );
};

export default App;
