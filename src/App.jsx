import { useEffect, useState } from 'react';
function App() {
  const [currentTab, setCurrentTab] = useState(1);
  const [tabData, setTabData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(function () {
    setLoading(true);
    fetch("https://jsonplaceholder.typicode.com/todos/" + currentTab)
      .then(res => res.json())
      .then(json => {
        setTabData(json);
        setLoading(false);
      })
      .catch(err => console.error("Fetch failed:", err));
  }, [currentTab]);
  return (
    <div className='min-h-screen bg-gray-50 flex flex-col items-center pt-12'>
      <div className='bg-white shadow-sm border border-gray-100 rounded-3xl p-2 flex gap-4 mb-8'>
        <button onClick={() => setCurrentTab(1)} className={`px-6 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-all  ${currentTab == 1 ? "bg-red-600 text-white shadow-md shadow-blue-100" : "text-gray-600 hover:bg-gray-50 font-extrabold"}`}>HOME</button>
        <button onClick={() => setCurrentTab(2)} className={`px-6 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-normal ${currentTab == 2 ? "bg-blue-600 text-white shadow-md shadow-blue-100" : "text-gray-600 hover:bg-gray-50 font-extrabold"}`}>MY NETWORK</button>
        <button onClick={() => setCurrentTab(3)} className={`px-6 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-noraml ${currentTab == 3 ? "bg-pink-400 text-white shadow-blue-100" : "text-gray-600 hover:bg-gray-50 font-extrabold"}`}>NOTIFICATIONS</button>
        <button onClick={() => setCurrentTab(4)} className={`px-6 py-2.5 rounded-xl text-sm font-bold tracking-wide transition-noraml ${currentTab == 4 ? "bg-amber-400 text-white shadow-blue-100" : "text-gray-600 hover:bg-gray-50 font-extrabold"}`}>MESSAGES</button>
      </div>
    </div>
  );
};

export default App;
