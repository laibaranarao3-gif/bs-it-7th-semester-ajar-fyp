'use client';
import { useState } from "react";
import { useDonations } from "../DonationContext";

export default function AllDonationsPage() {
  const { allDonations } = useDonations();
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 4;
  const totalPages = Math.ceil(allDonations.length / itemsPerPage);
  const paginatedData = allDonations.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="bg-white p-6 rounded-2xl shadow-md border">
      <h2 className="font-bold text-lg mb-4 text-black">All Donations</h2>
      <div className="divide-y">
        {paginatedData.map((d: any) => (
          <p key={d.id} className="text-sm py-3 text-gray-800 font-medium">{d.item} - {d.name} <span className="text-gray-500">({d.city})</span></p>
        ))}
      </div>
      <div className="flex justify-center gap-2 mt-6">
        <button disabled={currentPage === 1} onClick={() => setCurrentPage(p => p-1)} className="px-3 py-1 border rounded text-black">Prev</button>
        {[...Array(totalPages)].map((_, i) => (
          <button key={i} onClick={() => setCurrentPage(i+1)} className={`px-3 py-1 border rounded ${currentPage === i+1 ? 'bg-[#1e2d24] text-white' : 'bg-white text-black'}`}>{i+1}</button>
        ))}
        <button disabled={currentPage === totalPages} onClick={() => setCurrentPage(p => p+1)} className="px-3 py-1 border rounded text-black">Next</button>
      </div>
    </div>
  );
}