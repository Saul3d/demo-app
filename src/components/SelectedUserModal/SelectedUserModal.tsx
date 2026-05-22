import { Dialog } from '../ui/dialog';
import {
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import type { User } from '../../lib/types';

const SelectedUserModal = ({isOpen, selectedUsers, onClose}: {isOpen: boolean, selectedUsers: User[], onClose: () => void}) => {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="text-[16px] capitalize font-bold">
           These are the users you've selected:
          </DialogTitle>
        </DialogHeader>
        {selectedUsers.map((user) => (
          <div key={user.id} className="m-0 p-0 gap-0">
            <p className="text-[14px] capitalize">{user.name}</p>
          </div>
        ))}
      </DialogContent>
    </Dialog>
  );
}

export default SelectedUserModal
