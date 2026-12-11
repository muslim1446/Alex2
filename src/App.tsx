export default function App() {
  const handleDownload = () => {
    const link = document.createElement('a');
    link.href = '/api/book/download';
    link.download = 'Alex_2016_2026_International_Three_Editions.pdf';
    document.body.appendChild(link);
    link.click();
    link.remove();
  };

  return (
    <main className="min-h-screen w-full bg-white flex items-center justify-center">
      <button
        type="button"
        onClick={handleDownload}
        className="border border-neutral-500 bg-neutral-100 px-3.5 py-1.5 text-sm font-normal text-black rounded-[2px] cursor-pointer active:bg-neutral-200"
      >
        Download
      </button>
    </main>
  );
}
