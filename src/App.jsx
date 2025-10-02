import React, { useState, useEffect } from 'react';
import { Share } from '@capacitor/share';
import { App as CapApp } from '@capacitor/app';

const MOCK_NOTES = {
  '123': { id: '123', title: 'Ghi chú học tập', content: 'Nội dung về React và Capacitor', date: '2024-01-15' },
  '456': { id: '456', title: 'Danh sách mua sắm', content: 'Sữa, Bánh mì, Trứng', date: '2024-01-16' },
  '789': { id: '789', title: 'Ý tưởng dự án', content: 'Xây dựng app quản lý công việc', date: '2024-01-17' }
};

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedNote, setSelectedNote] = useState(null);
  const [deepLinkHistory, setDeepLinkHistory] = useState([]);

  useEffect(() => {
    const setupDeepLinks = async () => {
      CapApp.addListener('appUrlOpen', (event) => {
        handleDeepLink(event.url);
      });
      const launchUrl = await CapApp.getLaunchUrl();
      if (launchUrl?.url) handleDeepLink(launchUrl.url);
    };
    setupDeepLinks();
    return () => CapApp.removeAllListeners();
  }, []);

  const handleDeepLink = (url) => {
    const urlObj = new URL(url);
    const path = urlObj.hostname;
    const params = new URLSearchParams(urlObj.search);
    const noteId = params.get('id');

    const historyEntry = { url, timestamp: new Date().toISOString(), path, noteId };
    setDeepLinkHistory(prev => [historyEntry, ...prev].slice(0, 10));

    if (path === 'note' && noteId) {
      const note = MOCK_NOTES[noteId];
      if (note) {
        setSelectedNote(note);
        setCurrentView('detail');
      } else alert(`Không tìm thấy ghi chú với ID: ${noteId}`);
    } else if (path === 'list') setCurrentView('list');
    else if (path === 'history') setCurrentView('history');
  };

  const handleShare = async (note) => {
    try {
      await Share.share({
        title: note.title,
        text: `Xem ghi chú: ${note.title}`,
        url: `myapp://note?id=${note.id}`,
        dialogTitle: 'Chia sẻ ghi chú'
      });
    } catch (error) {
      console.error('Error sharing:', error);
    }
  };

  const testDeepLink = (noteId) => handleDeepLink(`myapp://note?id=${noteId}`);

  // --- Components ---

  const Header = () => (
    <header className="sticky top-0 z-20 bg-white shadow-md py-4 px-6 flex items-center justify-between">
      {currentView !== 'home' ? (
        <button
          onClick={() => setCurrentView('home')}
          className="text-blue-600 font-semibold hover:text-blue-800 transition"
        >
          ← Quay lại
        </button>
      ) : (
        <div />
      )}
      <h1 className="text-xl font-bold text-gray-900 mx-auto select-none">
        {currentView === 'home' && 'Trang chủ'}
        {currentView === 'list' && 'Danh sách ghi chú'}
        {currentView === 'detail' && 'Chi tiết ghi chú'}
        {currentView === 'history' && 'Lịch sử Deep Link'}
      </h1>
      <div style={{ width: 75 }} /> {/* placeholder để cân bằng header */}
    </header>
  );

  const HomeView = () => (
    <div className="space-y-6 max-w-xl mx-auto">
      <div className="rounded-lg bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 p-6 text-white shadow-lg">
        <h2 className="text-3xl font-extrabold mb-2">🔗 Deep Link & Share Demo</h2>
        <p className="opacity-90">Ứng dụng minh họa Deep Link và Share Sheet với React & Capacitor</p>
      </div>

      <div className="grid grid-cols-2 gap-5">
        <button
          onClick={() => setCurrentView('list')}
          className="flex flex-col items-center bg-indigo-600 hover:bg-indigo-700 text-white py-6 rounded-lg shadow-md transition"
          aria-label="Danh sách ghi chú"
        >
          <span className="text-5xl mb-3">📝</span>
          <span className="text-lg font-semibold">Danh sách ghi chú</span>
        </button>

        <button
          onClick={() => setCurrentView('history')}
          className="flex flex-col items-center bg-green-600 hover:bg-green-700 text-white py-6 rounded-lg shadow-md transition"
          aria-label="Lịch sử Deep Link"
        >
          <span className="text-5xl mb-3">📜</span>
          <span className="text-lg font-semibold">Lịch sử Deep Link</span>
        </button>
      </div>

      <section className="bg-yellow-100 border-l-4 border-yellow-400 rounded p-4 shadow-inner">
        <h3 className="font-semibold text-yellow-900 mb-3 text-lg">🧪 Test Deep Links</h3>
        <div className="flex flex-wrap gap-3">
          {Object.keys(MOCK_NOTES).map(id => (
            <button
              key={id}
              onClick={() => testDeepLink(id)}
              className="px-3 py-2 bg-white rounded shadow-sm text-blue-700 font-mono hover:bg-yellow-50 transition"
            >
              myapp://note?id={id}
            </button>
          ))}
          <button
            onClick={() => handleDeepLink('myapp://list')}
            className="px-3 py-2 bg-white rounded shadow-sm text-blue-700 font-mono hover:bg-yellow-50 transition"
          >
            myapp://list
          </button>
        </div>
      </section>
    </div>
  );

  const ListView = () => (
    <div className="max-w-xl mx-auto space-y-5">
      {Object.values(MOCK_NOTES).map(note => (
        <div
          key={note.id}
          className="bg-white rounded-lg p-5 shadow-md hover:shadow-xl transition cursor-pointer"
          onClick={() => {
            setSelectedNote(note);
            setCurrentView('detail');
          }}
          role="button"
          tabIndex={0}
          onKeyDown={e => { if (e.key === 'Enter') { setSelectedNote(note); setCurrentView('detail'); } }}
        >
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-semibold text-gray-900">{note.title}</h3>
            <span className="text-sm text-gray-500">{note.date}</span>
          </div>
          <p className="text-gray-700">{note.content}</p>

          <button
            onClick={e => {
              e.stopPropagation();
              handleShare(note);
            }}
            className="mt-4 bg-green-600 hover:bg-green-700 text-white py-2 px-4 rounded shadow-sm transition text-sm"
          >
            🔗 Chia sẻ
          </button>
        </div>
      ))}
    </div>
  );

  const DetailView = () => {
    if (!selectedNote) return null;
    return (
      <div className="max-w-xl mx-auto space-y-6">
        <div className="rounded-lg bg-gradient-to-r from-purple-600 to-pink-600 p-6 text-white shadow-lg">
          <h2 className="text-3xl font-bold">{selectedNote.title}</h2>
          <p className="opacity-90">ID: {selectedNote.id} • {selectedNote.date}</p>
        </div>

        <div className="bg-white rounded-lg p-6 shadow-md">
          <h3 className="text-xl font-semibold mb-3 text-gray-800">Nội dung:</h3>
          <p className="text-gray-700 whitespace-pre-line">{selectedNote.content}</p>
        </div>

        <div className="bg-blue-50 border border-blue-300 rounded-lg p-4">
          <h3 className="font-semibold text-blue-800 mb-2">🔗 Deep Link</h3>
          <code className="block bg-white px-3 py-2 rounded text-blue-700 font-mono select-all">
            myapp://note?id={selectedNote.id}
          </code>
        </div>

        <button
          onClick={() => handleShare(selectedNote)}
          className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded shadow-md font-semibold transition"
        >
          🔗 Chia sẻ ghi chú này
        </button>
      </div>
    );
  };

  const HistoryView = () => (
    <div className="max-w-xl mx-auto space-y-5">
      {deepLinkHistory.length === 0 ? (
        <div className="bg-white rounded-lg p-10 shadow-md text-center text-gray-600">
          <div className="text-5xl mb-4">🔍</div>
          <p>Chưa có lịch sử deep link</p>
          <p className="text-sm mt-2 text-gray-400">Thử click vào các link test ở trang chủ</p>
        </div>
      ) : (
        deepLinkHistory.map((entry, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg shadow-md p-5 flex flex-col space-y-2"
          >
            <div className="flex justify-between text-xs text-gray-500 font-mono">
              <span>#{deepLinkHistory.length - idx}</span>
              <span>{new Date(entry.timestamp).toLocaleString('vi-VN')}</span>
            </div>
            <code className="bg-blue-50 text-blue-800 rounded px-3 py-1 font-mono">{entry.url}</code>
            <div className="flex gap-2 text-xs">
              <span className="bg-purple-100 text-purple-800 rounded px-2 py-1">Path: {entry.path}</span>
              {entry.noteId && <span className="bg-green-100 text-green-800 rounded px-2 py-1">Note ID: {entry.noteId}</span>}
            </div>
          </div>
        ))
      )}

      {deepLinkHistory.length > 0 && (
        <button
          onClick={() => setDeepLinkHistory([])}
          className="mt-4 w-full bg-red-600 hover:bg-red-700 text-white py-3 rounded shadow-md font-semibold transition"
        >
          Xóa lịch sử
        </button>
      )}
    </div>
  );

  const BottomNav = () => (
    <nav className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg">
      <div className="max-w-xl mx-auto flex justify-around py-3">
        {[
          { key: 'home', label: 'Trang chủ', icon: '🏠' },
          { key: 'list', label: 'Ghi chú', icon: '📝' },
          { key: 'history', label: 'Lịch sử', icon: '📜' }
        ].map(({ key, label, icon }) => (
          <button
            key={key}
            onClick={() => setCurrentView(key)}
            className={`flex flex-col items-center text-sm font-medium transition ${
              currentView === key ? 'text-indigo-600' : 'text-gray-400 hover:text-indigo-600'
            }`}
            aria-label={label}
          >
            <span className="text-2xl">{icon}</span>
            {label}
          </button>
        ))}
      </div>
    </nav>
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      <Header />
      <main className="pt-4 pb-32">
        {currentView === 'home' && <HomeView />}
        {currentView === 'list' && <ListView />}
        {currentView === 'detail' && <DetailView />}
        {currentView === 'history' && <HistoryView />}
      </main>
      <BottomNav />
    </div>
  );
}

export default App;
