
function MyHobbies() {
  return (
    <section id="hobbies" className="mb-12">
      <div className="bg-white/70 backdrop-blur-sm rounded-2xl p-8 shadow-lg border border-white/30 hover:shadow-xl transition-all duration-300">
        <h2 className="text-3xl font-bold text-gray-800 mb-8 flex items-center">
          <div className="w-3 h-8 bg-gradient-to-b from-green-500 to-teal-600 rounded-full mr-4"></div>
          My Hobbies & Interests
        </h2>
        
        <div className="bg-gradient-to-r from-green-50 to-teal-50 p-6 rounded-xl border border-green-200">
          <p className="text-gray-700 leading-relaxed text-lg mb-6">
            Beyond coding, I enjoy various activities that keep me creative, active, and continuously learning. 
            These hobbies help me maintain a balanced lifestyle and often inspire my development work.
          </p>
          
          <ol className="space-y-4 text-lg">
            <li className="flex items-center bg-white/80 p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <span className="w-12 h-12 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-full flex items-center justify-center font-bold mr-4 text-lg flex-shrink-0">1</span>
              <div>
                <span className="font-semibold text-gray-800">Gaming & Technology</span>
                <p className="text-gray-600 text-base mt-1">Exploring the latest games and tech innovations keeps me updated with industry trends</p>
              </div>
            </li>
            
            <li className="flex items-center bg-white/80 p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <span className="w-12 h-12 bg-gradient-to-r from-green-500 to-green-600 text-white rounded-full flex items-center justify-center font-bold mr-4 text-lg flex-shrink-0">2</span>
              <div>
                <span className="font-semibold text-gray-800">Reading Tech Blogs</span>
                <p className="text-gray-600 text-base mt-1">Staying current with React, JavaScript, and web development best practices</p>
              </div>
            </li>
            
            <li className="flex items-center bg-white/80 p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <span className="w-12 h-12 bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-full flex items-center justify-center font-bold mr-4 text-lg flex-shrink-0">3</span>
              <div>
                <span className="font-semibold text-gray-800">Cricket</span>
                <p className="text-gray-600 text-base mt-1">Playing and watching cricket matches, especially following Pakistan's national team</p>
              </div>
            </li>
            
            <li className="flex items-center bg-white/80 p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <span className="w-12 h-12 bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-full flex items-center justify-center font-bold mr-4 text-lg flex-shrink-0">4</span>
              <div>
                <span className="font-semibold text-gray-800">Learning New Frameworks</span>
                <p className="text-gray-600 text-base mt-1">Experimenting with emerging web technologies and building side projects</p>
              </div>
            </li>
            
            <li className="flex items-center bg-white/80 p-4 rounded-lg shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-1">
              <span className="w-12 h-12 bg-gradient-to-r from-red-500 to-red-600 text-white rounded-full flex items-center justify-center font-bold mr-4 text-lg flex-shrink-0">5</span>
              <div>
                <span className="font-semibold text-gray-800">Photography</span>
                <p className="text-gray-600 text-base mt-1">Capturing moments and landscapes, which helps develop an eye for design and aesthetics</p>
              </div>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}

export default MyHobbies;