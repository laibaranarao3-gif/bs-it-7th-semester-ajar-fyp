'use client';
import { useState } from "react";

export default function DonorPage() {
  const [donorName, setDonorName] = useState("");
  const [category, setCategory] = useState("Clothes");
  const [quantity, setQuantity] = useState("");
  const [city, setCity] = useState("");
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [showForm, setShowForm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;

  const [allDonations, setAllDonations] = useState([
    { id: 1, item: "Medicines", name: "Ali", city: "Lahore" },
    { id: 2, item: "Clothes", name: "Fatima", city: "Gujranwala" },
    { id: 3, item: "Shoes", name: "Ahmed", city: "Sialkot" },
    { id: 4, item: "Books", name: "Ayesha", city: "Islamabad" },
    { id: 5, item: "Blankit", name: "Usman", city: "Karachi" },
    { id: 6, item: "Bag", name: "Zainab", city: "Lahore" },
    { id: 7, item: "Food", name: "Bilal", city: "Gujranwala" },
  ]);

  function handleDonate(e: any) {
    e.preventDefault();
    if(!donorName || !quantity || !city) return alert("Sab fields fill karen");
    const newItem = { id: allDonations.length + 1, item: category, name: donorName, city: city };
    setAllDonations([newItem, ...allDonations]);
    setDonorName(""); setQuantity(""); setCity("");
    setShowForm(false);
    setActiveTab("All Donations");
  }

  function tabStyle(tabName: string) {
    return activeTab === tabName 
    ? "bg-white text-[#1e2d24] p-2.5 rounded-lg font-bold cursor-pointer" 
    : "p-2.5 text-white/70 cursor-pointer hover:text-white hover:bg-white/10 rounded-lg";
  }

  const totalPages = Math.ceil(allDonations.length / itemsPerPage);
  const paginatedData = allDonations.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="flex min-h-screen bg-[#f5f7f5]">
      <div className="w-52 bg-[#1e2d24] text-white p-5">
        <h1 className="font-bold text-xl mb-8">Ajar</h1>
        <ul className="space-y-2 text-sm">
          <li onClick={() => setActiveTab("Dashboard")} className={tabStyle("Dashboard")}>Dashboard</li>
          <li onClick={() => setActiveTab("All Donations")} className={tabStyle("All Donations")}>All Donations</li>
          <li onClick={() => setActiveTab("Need Help")} className={tabStyle("Need Help")}>Need Help</li>
          <li onClick={() => setActiveTab("All Users")} className={tabStyle("All Users")}>All Users</li>
        </ul>
      </div>

      <main className="flex-1 p-6">
        <div className="mx-auto max-w-2xl">

          {activeTab === "Dashboard" && (
            <div>
              <div className="flex justify-between items-center my-6">
                <h1 className="text-3xl font-bold text-[#1e2d24]">AJAR - Donor Panel</h1>
                <button onClick={() => setShowForm(!showForm)} className="bg-[#1e2d24] text-white font-bold px-5 py-2.5 rounded-lg shadow">
                  {showForm ? "Close" : "+ Add Items"}
                </button>
              </div>

              {showForm && (
                <form onSubmit={handleDonate} className="bg-white p-6 rounded-2xl shadow-md grid gap-4 border">
                  <h2 className="font-bold text-lg text-black">Add New Donation Item</h2>
                  <input className="border border-gray-300 p-3 rounded-lg text-black bg-white placeholder:text-gray-400" placeholder="Donor Name" value={donorName} onChange={(e) => setDonorName(e.target.value)} required />
                  <select className="border border-gray-300 p-3 rounded-lg text-black bg-white" value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option>Clothes</option><option>Books</option><option>Shoes</option><option>Medicine</option><option>Bag</option><option>Blankit</option><option>Food</option>
                  </select>
                  <input className="border border-gray-300 p-3 rounded-lg text-black bg-white placeholder:text-gray-400" placeholder="Quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
                  <input className="border border-gray-300 p-3 rounded-lg text-black bg-white placeholder:text-gray-400" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} required />
                  <button className="bg-green-700 text-white font-bold p-3 rounded-lg">Donate Karo</button>
                </form>
              )}
            </div>
          )}

          {/* --- FIXED WHITE CARDS --- */}
          {activeTab === "All Donations" && (
            <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
              <h2 className="font-bold text-lg mb-4 text-black">All Donations</h2>
              <div className="divide-y divide-gray-200">
                {paginatedData.map((d) => (
                  <p key={d.id} className="text-sm py-3 text-gray-800 font-medium">
                    {d.item} - {d.name} <span className="text-gray-500">({d.city})</span>
                  </p>
                ))}
              </div>
              <div className="flex justify-center gap-2 mt-6">
                <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p-1)} className="px-3 py-1 border rounded text-black disabled:opacity-30">Prev</button>
                {[...Array(totalPages)].map((_, i) => (
                  <button key={i} onClick={() => setCurrentPage(i+1)} className={`px-3 py-1 border rounded ${currentPage === i+1 ? 'bg-[#1e2d24] text-white' : 'bg-white text-black'}`}>
                    {i+1}
                  </button>
                ))}
                <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p+1)} className="px-3 py-1 border rounded text-black disabled:opacity-30">Next</button>
              </div>
            </div>
          )}

          {activeTab === "Need Help" && (
            <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
              <h2 className="font-bold text-lg mb-4 text-black">Need Help Requests</h2>
              <p className="text-sm border-b py-3 text-gray-800">Books - Student need books</p>
              <p className="text-sm border-b py-3 text-gray-800">Food - Family needs food</p>
              <p className="text-sm py-3 text-gray-800">Medicine - Old man needs medicine</p>
            </div>
          )}

          {activeTab === "All Users" && (
            <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
              <h2 className="font-bold text-lg mb-4 text-black">All Users</h2>
              <p className="text-sm text-gray-800 font-medium">Total Users: 20</p>
              <p className="text-sm text-gray-800">Donors: 12</p>
              <p className="text-sm text-gray-800">Needy: 8</p>
            </div>
          )}

        </div>
      </main>
    </div>
  );
}