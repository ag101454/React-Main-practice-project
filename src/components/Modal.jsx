// components/Modal.jsx
import { forwardRef, useImperativeHandle, useRef } from "react";
import { createPortal } from "react-dom";

const Modal = forwardRef(function Modal({ children, buttonCaption = "Close" }, ref) {
  const dialog = useRef();

  useImperativeHandle(ref, () => {
    return {
      open() {
        dialog.current.showModal();
      }
    };
  });

  return createPortal(
    <dialog 
      ref={dialog} 
      className="backdrop:bg-gray-900 backdrop:opacity-75 bg-white rounded-xl shadow-2xl p-0 w-full max-w-md overflow-hidden animate-in fade-in-90 zoom-in-90"
    >
      <div className="p-6">
        {children}
      </div>
      <div className="bg-gray-50 px-6 py-4 border-t border-gray-200 flex justify-end">
        <form method="dialog">
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            {buttonCaption}
          </button>
        </form>
      </div>
    </dialog>,
    document.getElementById('modal-root')
  );
});

export default Modal;