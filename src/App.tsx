import { useEffect, useState } from "react";
import UserCards from "./components/UserCard/UserCards";
import type { User } from "./lib/types";
import SelectedUsersModal from "./components/SelectedUserModal/SelectedUserModal";

function App() {
  const [users, setUsers] = useState<User[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<User[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => setUsers(data));
  }, []);

  const showSelectedUsers = () => {
    if (selectedUsers.length > 0) {
      setIsModalOpen(true);
    } else {
      setIsModalOpen(false);
    }
  }

  const closeModal = () => {
    setSelectedUsers([]);
    setIsModalOpen(false);
  };

  return (
    <>
      <main className="flex flex-col items-center align-middle justify-items-center p-6">
        <header className="p-4 text-2xl font-bold bg-blue-600 text-white w-1/2 mx-auto p-10">
          HealthStream Employees
        </header>
        <div className="flex flex-col items-center justify-center"></div>
        {users.map((user) => {
          return (
            <UserCards
              key={user.id}
              user={user}
              setSelectedUsers={setSelectedUsers}
              selectedUsers={selectedUsers}
            />
          );
        })}
        <div className="flex justify-center">
          {/* <button className="bg-blue-500 text-white p-2 rounded-md" onClick={() => {console.log(selectedUsers)}}> */}
          <button
            className="bg-blue-500 text-white p-2 rounded-md"
            onClick={showSelectedUsers}
          >
            Submit
          </button>
        </div>
      </main>
      <SelectedUsersModal
        isOpen={isModalOpen}
        selectedUsers={selectedUsers}
        onClose={closeModal}

      />
    </>
  );
}

export default App;
