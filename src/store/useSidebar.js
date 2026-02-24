import { create } from "zustand"

const useSidebar = create((set, get) => ({
  isSidebarOpen: false,
  toggleSideBar: () =>
    set({ isSidebarOpen: get().isSidebarOpen ? false : true }),
}))

export default useSidebar
