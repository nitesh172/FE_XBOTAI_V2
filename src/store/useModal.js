import { create } from "zustand"

const useModal = create((set, get) => ({
  isModal: false,
  messageId: null,
  conversationId: null,
  setIds: (conversationId, messageId) =>
    set({ conversationId: conversationId, messageId: messageId }),
  toggleModal: () =>
    set({
      isModal: get().isModal ? false : true,
    }),
}))

export default useModal
