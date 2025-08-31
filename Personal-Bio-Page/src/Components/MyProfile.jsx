
const MyProfile = () => {
  return (
    <section id="profile" className="mb-12">
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/30 hover:shadow-xl transition-all duration-300">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center">
          <div className="w-3 h-8 bg-gradient-to-b from-blue-500 to-purple-600 rounded-full mr-4"></div>
          My Profile
        </h2>
        
        <div className="flex flex-col lg:flex-row items-center lg:items-start gap-8">
          {/* Profile Picture */}
          <div className="flex-shrink-0">
            <div className="w-48 h-48 bg-gradient-to-br from-blue-400 via-purple-500 to-pink-500 rounded-full p-1 shadow-xl">
              <div className="w-full h-full bg-gray-100 rounded-full flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-blue-50 to-purple-50 flex items-center justify-center">
                  <span className="text-6xl font-bold text-gray-400">WN</span>
                </div>
              </div>
            </div>
          </div>
          
          {/* Biography */}
          <div className="flex-1">
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 p-6 rounded-xl border border-blue-200">
              <h3 className="text-2xl font-semibold text-gray-800 mb-4 text-center lg:text-left">React.js Web Developer</h3>
              <p className="text-gray-700 leading-relaxed text-lg">
                Hi, I'm Wasiq Naveed, a passionate React.js web developer with extensive experience in building modern, 
                scalable web applications. I specialize in creating user-friendly interfaces using the latest React ecosystem 
                including React 19. My expertise spans from crafting responsive designs with Tailwind CSS 
                to implementing complex solutions. I'm dedicated to writing clean, maintainable code that follows 
                best practices and accessibility standards.
              </p>
              
              {/* Skills Tags */}
              <div className="mt-6">
                <h4 className="font-semibold text-gray-800 mb-3">Core Technologies:</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-white rounded-full text-sm font-medium text-blue-600 border border-blue-200 shadow-sm">React 19</span>
                  <span className="px-3 py-1 bg-white rounded-full text-sm font-medium text-blue-600 border border-blue-200 shadow-sm">JavaScript</span>
                  <span className="px-3 py-1 bg-white rounded-full text-sm font-medium text-blue-600 border border-blue-200 shadow-sm">Tailwind CSS</span>
                  <span className="px-3 py-1 bg-white rounded-full text-sm font-medium text-blue-600 border border-blue-200 shadow-sm">Bootstrap 5</span>
                  <span className="px-3 py-1 bg-white rounded-full text-sm font-medium text-blue-600 border border-blue-200 shadow-sm">Framer Motion</span>
                  <span className="px-3 py-1 bg-white rounded-full text-sm font-medium text-blue-600 border border-blue-200 shadow-sm">HTML5</span>
                  <span className="px-3 py-1 bg-white rounded-full text-sm font-medium text-blue-600 border border-blue-200 shadow-sm">CSS3</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );

}

export default MyProfile;