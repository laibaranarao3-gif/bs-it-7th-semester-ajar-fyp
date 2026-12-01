'use client';
import { useState } from "react";
import { useDonations } from "./DonationContext";

export default function DashboardPage() {
  const [donorName, setDonorName] = useState("");
  const [category, setCategory] = useState("Clothes");
  const [quantity, setQuantity] = useState("");
  const [city, setCity] = useState("");
  const [showForm, setShowForm] = useState(false);
  const { allDonations, setAllDonations } = useDonations();
  const [activeTab, setActiveTab] = useState("Dashboard");
  const [showForm, setShowForm] = useState(false); // Add Items ke liye

  function handleDonate(e: any) {
    e.preventDefault();
    if(!donorName || !quantity || !city) return alert("Sab fields fill karen");
    const newItem = { id: allDonations.length + 1, item: category, name: donorName, city: city };
    setAllDonations([newItem, ...allDonations]);
    setDonorName(""); setQuantity(""); setCity(""); setShowForm(false);
    alert("Donate kiya: " + donorName);
    setShowForm(false); // donate ke baad form band
    setActiveTab("All Donations");
  }

  function tabStyle(tabName: string) {
    return activeTab === tabName 
    ? "bg-white text-black p-2 rounded font-bold cursor-pointer" 
    : "p-2 opacity-60 cursor-pointer hover:opacity-100";
  }

  return (
    <div>
      <div className="flex justify-between items-center my-6">
        <h1 className="text-3xl font-bold text-[#1e2d24]">AJAR - Donor Panel</h1>
        <button onClick={() => setShowForm(!showForm)} className="bg-[#1e2d24] text-white font-bold px-5 py-2.5 rounded-lg">{showForm ? "Close" : "+ Add Items"}</button>
    <div className="flex min-h-screen bg-gray-100">
      <div className="w-52 bg-[#1e2d24] text-white p-5">
        <h1 className="font-bold text-xl mb-8">Ajar</h1>
        <ul className="space-y-2 text-sm">
          <li onClick={() => setActiveTab("Dashboard")} className={tabStyle("Dashboard")}>Dashboard</li>
          <li onClick={() => setActiveTab("All Donations")} className={tabStyle("All Donations")}>All Donations</li>
          <li onClick={() => setActiveTab("Need Help")} className={tabStyle("Need Help")}>Need Help</li>
          <li onClick={() => setActiveTab("All Users")} className={tabStyle("All Users")}>All Users</li>
        </ul>
      </div>
      {showForm && (
        <form onSubmit={handleDonate} className="bg-white p-6 rounded-2xl shadow-md grid gap-4 border">
          <h2 className="font-bold text-lg text-black">Add New Donation Item</h2>
          <input className="border p-3 rounded-lg text-black" placeholder="Donor Name" value={donorName} onChange={(e) => setDonorName(e.target.value)} required />
          <select className="border p-3 rounded-lg text-black" value={category} onChange={(e) => setCategory(e.target.value)}>
            <option>Clothes</option><option>Books</option><option>Shoes</option><option>Medicine</option><option>Bag</option><option>Blankit</option><option>Food</option>
          </select>
          <input className="border p-3 rounded-lg text-black" placeholder="Quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} required />
          <input className="border p-3 rounded-lg text-black" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} required />
          <button className="bg-green-700 text-white font-bold p-3 rounded-lg">Donate Karo</button>
        </form>
      )}

      <main className="flex-1 p-4">
        <div className="mx-auto max-w-2xl">

          {activeTab === "Dashboard" && (
            <div>
              <div className="flex justify-between items-center my-6">
                <h1 className="text-3xl font-bold text-green-700">AJAR - Donor Panel</h1>
                <button onClick={() => setShowForm(!showForm)} className="bg-[#1e2d24] text-white font-bold px-5 py-2 rounded-lg">
                  {showForm ? "Close" : "+ Add Items"}
                </button>
              </div>

              {showForm && (
                <form onSubmit={handleDonate} className="bg-white p-6 rounded-2xl shadow-md grid gap-4">
                  <input className="border p-3 rounded-lg text-black" placeholder="Donor Name" value={donorName} onChange={(e) => setDonorName(e.target.value)} />
                  <select className="border p-3 rounded-lg text-black" value={category} onChange={(e) => setCategory(e.target.value)}>
                    <option>Clothes</option>
                    <option>Books</option>
                    <option>Shoes</option>
                    <option>Medicine</option>
                    <option>Bag</option>
                    <option>Blankit</option>
                  </select>
                  <input className="border p-3 rounded-lg text-black" placeholder="Quantity" value={quantity} onChange={(e) => setQuantity(e.target.value)} />
                  <input className="border p-3 rounded-lg text-black" placeholder="City" value={city} onChange={(e) => setCity(e.target.value)} />
                  <button className="bg-green-600 text-white font-bold p-3 rounded-lg">Donate Karo</button>
                </form>
              )}
            </div>
          )}

          {activeTab === "All Donations" && (
            <div className="bg-white p-6 rounded-2xl shadow-md text-black">
              <h2 className="font-bold text-lg mb-4">All Donations</h2>
              <p className="text-sm border-b py-2">Medicines - Ali (Lahore)</p>
              <p className="text-sm border-b py-2">Clothes - Fatima (Gujranwala)</p>
              <p className="text-sm py-2">Shoes - Ahmed (Sialkot)</p>
            </div>
          )}
          {activeTab === "Need Help" && (
            <div className="bg-white p-6 rounded-2xl shadow-md text-black">
              <h2 className="font-bold text-lg mb-4">Need Help Requests</h2>
              <p className="text-sm border-b py-2">Books - Student need books</p>
              <p className="text-sm py-2">Food - Family needs food</p>
            </div>
          )}
          {activeTab === "All Users" && (
            <div className="bg-white p-6 rounded-2xl shadow-md text-black">
              <h2 className="font-bold text-lg mb-4">All Users</h2>
              <p className="text-sm">Total Users: 20</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}