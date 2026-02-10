"use client";
import Image from "next/image";
import Header from "@/components/header/header";
import Footer from "@/components/footer/footer";
import axios from "axios";
import { useEffect, useState } from "react";

interface User {
  id: number;
  name: string;
  email: string;
}

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get(
          "https://jsonplaceholder.typicode.com/users",
        );
        setUsers(response.data);
      } catch (error) {
        console.error("Error fetching data:", error);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="h-full">
      <Header />
      <div className="flex flex-col items-center justify-center gap-10">
        <h1 className="text-4xl text-orange-400">Home Page</h1>
        <button
          type="button"
          className="bg-blue-500 text-white px-4 py-2 rounded-full cursor-pointer"
        >
          Touch me
        </button>
        <Image
          src={"/sakka.jpg"}
          alt="Sakka photo"
          height={500}
          width={500}
          className="rounded-full"
        />
      </div>
      {users.length > 0 && (
        <div className="mt-10 flex flex-col items-center justify-center gap-2">
          <h2 className="text-2xl text-red-700 mb-4">Users</h2>
          <ul className="list-disc list-inside flex flex-col items-start justify-center">
            {users.map((user) => (
              <li key={user.id} className="text-orange-500">
                {user.name} - {user.email}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="mt-10"></div>
      <Footer />
    </div>
  );
}
