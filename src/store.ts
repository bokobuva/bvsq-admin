
import { create } from 'zustand';
import { devtools, persist } from 'zustand/middleware';
import { Admin } from './types.ts';

interface AdminState {
    admin: Admin;
    setAdmin: (admin: Admin) => void
    bears: number;
    increase: (by: number) => void;
  }
  
const useStore = create<AdminState>()(
    devtools(
      persist(
        (set) => ({
          admin: {
            name: '',
            email: '',
            image: null,
            last_active: '',
            role: '',
          },
          setAdmin: (admin: Admin) => set(()=> ({ admin: admin})),
          bears: 0,
          increase: (by) => set((state) => ({ bears: state.bears + by })),
        }),
        {
          name: 'bear-storage',
        }
      )
    )
  );

  export default useStore;
