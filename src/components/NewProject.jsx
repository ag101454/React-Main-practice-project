// components/NewProject.jsx
import { useRef } from "react";
import Input from "./Input.jsx";
import Modal from "./Modal.jsx";
import { motion } from "framer-motion";

export default function NewProject({ onAdd, onCancel }) {
  const modal = useRef();
  const title = useRef();
  const description = useRef();
  const dueDate = useRef();

  function handleSave() {
    const enteredTitle = title.current.value;
    const enteredDescription = description.current.value;
    const enteredDueDate = dueDate.current.value;

    if (enteredTitle.trim() === '' || enteredDescription.trim() === '' || enteredDueDate.trim() === '') {
      modal.current.open();
      return;
    }

    onAdd({
      title: enteredTitle,
      description: enteredDescription,
      dueDate: enteredDueDate
    });
  }

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { 
      y: 0, 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <>
      <Modal ref={modal} buttonCaption="Okay">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100 mb-4">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-red-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">Invalid Input</h3>
          <p className="text-gray-500">Please make sure you provide a valid value for every input field.</p>
        </div>
      </Modal>
      
      <motion.div 
        className="h-full overflow-y-auto p-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        <div className="max-w-2xl mx-auto">
          <motion.div 
            className="md:col-span-1 mb-6"
            variants={itemVariants}
            initial="hidden"
            animate="visible"
          >
            <h3 className="text-2xl font-bold text-gray-800 mb-2">Create New Project</h3>
            <p className="text-gray-500">Get started by filling in the information below to create your new project.</p>
          </motion.div>
          
          <motion.div 
            className="bg-white shadow-lg rounded-xl overflow-hidden border border-gray-100"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
          >
            <div className="px-6 py-7 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-200">
              <h4 className="text-lg font-medium text-gray-800">Project Details</h4>
              <p className="text-sm text-gray-500 mt-1">Provide the basic information about your project</p>
            </div>
            
            <div className="px-6 py-7">
              <div className="grid grid-cols-1 gap-6">
                <Input ref={title} label="Project Title" placeholder="Enter project title" />
                <Input ref={description} label="Description" textarea placeholder="Describe your project" />
                <Input type="date" ref={dueDate} label="Due Date" />
              </div>
            </div>
            
            <div className="px-6 py-5 bg-gray-50 border-t border-gray-200 flex justify-between">
              <motion.button
                type="button"
                className="px-4 py-2 border border-gray-300 shadow-sm text-sm font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-colors duration-300"
                onClick={onCancel}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Cancel
              </motion.button>
              <motion.button
                type="button"
                className="px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-all duration-300"
                onClick={handleSave}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Create Project
              </motion.button>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </>
  );
}