import { useEffect, useState } from "react";
import { Spinner } from "flowbite-react";

export default function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://api.escuelajs.co/api/v1/users/2")
      .then((res) => res.json())
      .then((data) => {
        setUser(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

    if (loading) {
    return (
      <div className="flex justify-center">
        <Spinner aria-label="Default status example"/>
        Sedang mengambil Data
      </div>
    )
  }

  if (!user) return <p className="text-center text-red-500">Profile not found.</p>;

  return (
    <div className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8">
      <div className="flex items-center gap-8">
        
        <div className="flex-1">
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-gray-500 mb-4">{user.role}</p>

          <div className="space-y-2 text-sm">
            <p>
              <span className="font-semibold">Email:</span>{" "}
              {user.email}
            </p>
            <p>
              <span className="font-semibold">User ID:</span>{" "}
              {user.id}
            </p>
            <p>
              <span className="font-semibold">Role:</span>{" "}
              {user.role}
            </p>
          </div>
        </div>

        <div className="flex-shrink-0">
          <img
            src={user.avatar}
            alt={user.name}
            className="w-40 h-40 rounded-full object-cover border-4 border-blue-500 shadow"
          />
        </div>
      </div>
    </div>
  );
}