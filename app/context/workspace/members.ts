import type { ContextWorkspaceMemberProps } from '../../../shared/types/context/workspace';

import { action, computed, makeObservable, observable } from 'mobx';

class WorkspaceMembersStore {
  team: Map<string, ContextWorkspaceMemberProps>;

  constructor() {
    this.team = observable.map();

    makeObservable(this, {
      team: observable,
      setTeam: action,
      updateMemberPermission: action,
      removeMember: action,
      teamMembers: computed,
    });
  }

  get teamMembers() {
    return Array.from(this.team.values());
  }

  setTeam = (data: ContextWorkspaceMemberProps[]) => {
    for (const user of data) {
      this.team.set(user.email, user);
    }
  };

  updateMemberPermission = (email: string, permission: number) => {
    const user: ContextWorkspaceMemberProps | undefined = this.team.get(email);

    if (user) {
      user.permission = permission;
      this.team.set(email, user);
    }
  };

  removeMember = (email: string) => {
    this.team.delete(email);
  };
}

const workspaceMembers = new WorkspaceMembersStore();
const useWorkspaceMembersContext = () => workspaceMembers;

export default useWorkspaceMembersContext;
