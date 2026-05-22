import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card";
import type { User } from "@/lib/types";
interface UserCardsProps {
  user: User;
  setSelectedUsers: (users: User[]) => void;
  selectedUsers: User[];
}


const UserCards = ({ user, setSelectedUsers, selectedUsers }: UserCardsProps) => {
  const isChecked = selectedUsers.some(u => u.id === user.id);

  const handleClickUser = () => {
    if (isChecked) {
      setSelectedUsers(selectedUsers.filter(u => u.id !== user.id));
    } else {
      setSelectedUsers([...selectedUsers, user]);
    }
  }

  return (
    <Card
      className={
        isChecked
          ? "w-1/2 align-middle mx-auto my-1 p-2 gap-2 rounded-none border-1 border-blue-400 "
          : "w-1/2 align-middle mx-auto m-1 p-2 gap-1 rounded-none "
      }
      onClick={handleClickUser}
    >
      <CardHeader></CardHeader>
      <CardContent className="flex gap-3">
        <input type="checkbox" checked={isChecked} onChange={handleClickUser} />
        <label>
          <p>
            <strong>{user.name}</strong>
          </p>
          <p>{user.email}</p>
        </label>
      </CardContent>
    </Card>
  );
}

export default UserCards
