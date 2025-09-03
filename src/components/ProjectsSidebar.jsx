// components/ProjectsSidebar.jsx
import Button from "./Button.jsx";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

export default function ProjectsSidebar({ 
  onStartAddProject, 
  projects, 
  onSelectProject, 
  selectedProjectId,
  userProfile,
  onUpdateProfile 
}) {
  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [tempProfile, setTempProfile] = useState(userProfile);

  const handleSaveProfile = () => {
    onUpdateProfile(tempProfile);
    setIsEditingProfile(false);
  };

  const handleCancelEdit = () => {
    setTempProfile(userProfile);
    setIsEditingProfile(false);
  };

  // Animation variants
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { x: -20, opacity: 0 },
    visible: { 
      x: 0, 
      opacity: 1,
      transition: { duration: 0.5 }
    }
  };

  return (
    <motion.aside 
      className="w-80 bg-gradient-to-b from-indigo-900 to-purple-800 shadow-xl flex flex-col"
      initial={{ x: -20, opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      <motion.div 
        className="p-6 border-b border-indigo-800"
        variants={itemVariants}
      >
        <h1 className="text-2xl font-bold text-white flex items-center">
          <svg xmlns="http://www.w3.org/2000/svg" className="h-7 w-7 mr-2 text-blue-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
          </svg>
          Project Manager
        </h1>
        <p className="text-indigo-200 text-sm mt-1">Organize your work efficiently</p>
      </motion.div>
      
      <motion.div 
        className="p-6"
        variants={itemVariants}
      >
        <Button onClick={onStartAddProject}>
          <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          New Project
        </Button>
      </motion.div>
      
      <motion.div 
        className="flex-1 overflow-y-auto px-3 pb-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h2 
          className="px-3 text-xs font-semibold text-indigo-300 uppercase tracking-wider mb-3"
          variants={itemVariants}
        >
          Your Projects
        </motion.h2>
        
        {projects.length > 0 ? (
          <ul>
            <AnimatePresence>
              {projects.map((project) => (
                <motion.li 
                  key={project.id}
                  variants={itemVariants}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.button
                    className={`w-full flex items-center p-3 rounded-lg transition-all duration-300 mb-1 text-left group ${
                      project.id === selectedProjectId 
                        ? "bg-indigo-700 text-white shadow-md" 
                        : "text-indigo-100 hover:bg-indigo-800 hover:text-white"
                    }`}
                    onClick={() => onSelectProject(project.id)}
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-3 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                    </svg>
                    <span className="truncate flex-1">{project.title}</span>
                    <svg xmlns="http://www.w3.org/2000/svg" className={`h-4 w-4 ml-2 transform transition-transform duration-300 ${project.id === selectedProjectId ? 'rotate-0 opacity-100' : 'rotate-90 opacity-0 group-hover:rotate-0 group-hover:opacity-100'}`} fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </motion.button>
                </motion.li>
              ))}
            </AnimatePresence>
          </ul>
        ) : (
          <motion.div 
            className="text-center py-8 px-4"
            variants={itemVariants}
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 mx-auto text-indigo-400 mb-3 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <p className="text-indigo-200 text-sm">No projects yet. Create your first project to get started.</p>
          </motion.div>
        )}
      </motion.div>
      
      <motion.div 
        className="p-4 border-t border-indigo-800"
        variants={itemVariants}
      >
        {isEditingProfile ? (
          <motion.div 
            className="bg-indigo-800 p-4 rounded-lg"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-sm font-medium text-white mb-2">Edit Profile</h3>
            <div className="space-y-2">
              <input
                type="text"
                value={tempProfile.name}
                onChange={(e) => setTempProfile({...tempProfile, name: e.target.value})}
                placeholder="Your Name"
                className="w-full p-2 text-sm rounded bg-indigo-700 text-white placeholder-indigo-300 border border-indigo-600 focus:border-indigo-400 focus:outline-none"
              />
              <input
                type="email"
                value={tempProfile.email}
                onChange={(e) => setTempProfile({...tempProfile, email: e.target.value})}
                placeholder="your.email@example.com"
                className="w-full p-2 text-sm rounded bg-indigo-700 text-white placeholder-indigo-300 border border-indigo-600 focus:border-indigo-400 focus:outline-none"
              />
            </div>
            <div className="flex justify-end space-x-2 mt-3">
              <button
                onClick={handleCancelEdit}
                className="px-2 py-1 text-xs text-indigo-200 hover:text-white"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveProfile}
                className="px-3 py-1 text-xs bg-indigo-600 text-white rounded hover:bg-indigo-500"
              >
                Save
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.div 
            className="flex items-center justify-between p-2 rounded-lg hover:bg-indigo-800 transition-colors cursor-pointer"
            onClick={() => setIsEditingProfile(true)}
            whileHover={{ backgroundColor: "rgba(55, 48, 163, 0.5)" }}
          >
            <div className="flex items-center">
              <div className="h-10 w-10 rounded-full bg-gradient-to-r from-blue-400 to-purple-500 flex items-center justify-center shadow-md">
                <span className="text-white font-semibold">
                  {userProfile.name ? userProfile.name.charAt(0).toUpperCase() : 'U'}
                </span>
              </div>
              <div className="ml-3">
                <p className="text-sm font-medium text-white">
                  {userProfile.name || "User Name"}
                </p>
                <p className="text-xs text-indigo-200">
                  {userProfile.email || "Click to add your email"}
                </p>
              </div>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
            </svg>
          </motion.div>
        )}
      </motion.div>
    </motion.aside>
  );
}