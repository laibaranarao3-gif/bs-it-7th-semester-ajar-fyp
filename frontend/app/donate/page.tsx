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

  function handleDonate(e: any) {
    e.preventDefault();
    if(!donorName || !quantity || !city) return alert("Sab fields fill karen");
    const newItem = { id: allDonations.length + 1, item: category, name: donorName, city: city };
    setAllDonations([newItem, ...allDonations]);
    setDonorName(""); setQuantity(""); setCity(""); setShowForm(false);
  }

  return (
    <div>
      <div className="flex justify-between items-center my-6">
        <h1 className="text-3xl font-bold text-[#1e2d24]">AJAR - Donor Panel</h1>
        <button onClick={() => setShowForm(!showForm)} className="bg-[#1e2d24] text-white font-bold px-5 py-2.5 rounded-lg">{showForm ? "Close" : "+ Add Items"}</button>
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
    </div>
  );
}