'use client';
import { createContext, useContext, useState } from "react";

const DonationContext = createContext<any>(null);

export function DonationProvider({ children }: { children: React.ReactNode }) {
  const [allDonations, setAllDonations] = useState([
    { id: 1, item: "Medicines", name: "Ali", city: "Lahore" },
    { id: 2, item: "Clothes", name: "Fatima", city: "Gujranwala" },
    { id: 3, item: "Shoes", name: "Ahmed", city: "Sialkot" },
    { id: 4, item: "Books", name: "Ayesha", city: "Islamabad" },
    { id: 5, item: "Blankit", name: "Usman", city: "Karachi" },
    { id: 6, item: "Bag", name: "Zainab", city: "Lahore" },
    { id: 7, item: "Food", name: "Bilal", city: "Gujranwala" },
  ]);
  return (
    <DonationContext.Provider value={{ allDonations, setAllDonations }}>
      {children}
    </DonationContext.Provider>
  );
}

export const useDonations = () => useContext(DonationContext);