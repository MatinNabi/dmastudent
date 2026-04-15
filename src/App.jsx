import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Sun, Moon, Video, LayoutDashboard } from 'lucide-react';

function App() {
  const [videos, setVideos] = useState([]);
  const [filteredVideos, setFilteredVideos] = useState([]);
  const [category, setCategory] = useState('Hamısı');
  const [darkMode, setDarkMode] = useState(true);

  // MƏLUMATI ÇƏKMƏK (Təmiz Link!)
  useEffect(() => {
    // Heç bir proxy-siz, birbaşa öz linkin
    axios.get('https://dmastudent.page.gd/get_videos.php')
      .then(res => {
        // Əgər gələn data massivdirsə set et
        const data = Array.isArray(res.data) ? res.data : [];
        setVideos(data);
        setFilteredVideos(data);
      })
      .catch(err => {
        console.error("API Xətası:", err);
      });
  }, []);

  // Kateqoriya Filtri
  useEffect(() => {
    if (category === 'Hamısı') {
      setFilteredVideos(videos);
    } else {
      setFilteredVideos(videos.filter(v => v.category_name === category));
    }
  }, [category, videos]);

  const categories = ['Hamısı', 'HTML', 'CSS', 'JavaScript', 'React', 'PHP'];

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="min-h-screen bg-slate-50 dark:bg-[#0f172a] text-slate-900 dark:text-slate-200 transition-colors duration-300 font-sans">
        
        {/* Navigation */}
        <nav className="sticky top-0 z-50 bg-white/90 dark:bg-[#1e293b]/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-700 p-4">
          <div className="container mx-auto flex justify-between items-center">
            <div className="flex items-center gap-2">
              <Video className="text-blue-500" />
              <h1 className="text-xl font-black tracking-tighter bg-gradient-to-r from-blue-500 to-emerald-400 bg-clip-text text-transparent">
                MYDEV.EDU
              </h1>
            </div>

            <div className="hidden md:flex gap-6 text-[11px] font-bold uppercase tracking-widest">
              {categories.map(cat => (
                <button 
                  key={cat}
                  onClick={() => setCategory(cat)}
                  className={`transition-all pb-1 ${category === cat ? 'text-blue-500 border-b-2 border-blue-500' : 'text-slate-500 hover:text-blue-400'}`}
                >
                  {cat}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-3">
              <button 
                onClick={() => setDarkMode(!darkMode)}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:rotate-12 transition-all shadow-sm"
              >
                {darkMode ? <Sun size={18} className="text-yellow-400" /> : <Moon size={18} className="text-blue-600" />}
              </button>
              <a 
                href="admin.php" 
                className="p-2 bg-blue-600 text-white rounded-xl hover:bg-blue-700 transition shadow-lg shadow-blue-500/30"
              >
                <LayoutDashboard size={18} />
              </a>
            </div>
          </div>
        </nav>

        {/* Main Section */}
        <main className="container mx-auto px-4 py-12">
          <div className="mb-10">
            <h2 className="text-3xl font-black uppercase italic tracking-tight">Dərs Materialları</h2>
            <div className="h-1 w-20 bg-blue-500 mt-2 rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredVideos.length > 0 ? filteredVideos.map(video => (
              <div key={video.id} className="group bg-white dark:bg-[#1e293b] rounded-[2rem] overflow-hidden border border-slate-200 dark:border-slate-800 hover:border-blue-500/50 transition-all duration-500 hover:-translate-y-2 shadow-sm">
                <div className="aspect-video bg-black relative">
                  <iframe 
                    src={video.video_url} 
                    className="absolute inset-0 w-full h-full border-none"
                    title={video.title}
                    allowFullScreen
                  ></iframe>
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-3">
                    <span className="text-[10px] font-bold bg-blue-500/10 text-blue-500 px-2 py-1 rounded-md uppercase">
                      {video.category_name}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold leading-snug group-hover:text-blue-500 transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-slate-500 dark:text-slate-400 mt-3 text-sm line-clamp-2">
                    {video.description}
                  </p>
                </div>
              </div>
            )) : (
              <div className="col-span-full py-20 text-center">
                <p className="text-slate-400 italic text-lg">Məlumatlar gətirilir və ya tapılmadı...</p>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}

export default App;