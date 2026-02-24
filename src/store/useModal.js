import { create } from "zustand"

const useModal = create((set, get) => ({
  isModal: false,
  toggleModal: () =>
    set({
      isModal: get().isModal ? false : true,
    }),
}))

export default useModal
