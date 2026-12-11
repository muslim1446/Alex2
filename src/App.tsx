const EDITION_DOWNLOADS = [
  {
    href: '/api/book/download/en-US',
    filename: 'Alex_Vance_The_Ledger_of_4B_Original_English.pdf',
  },
  {
    href: '/api/book/download/ar-JO',
    filename: 'Alex_Vance_Daftar_Shuqqah_4B_Jordanian_Arabic.pdf',
  },
  {
    href: '/api/book/download/ms-JR',
    filename: 'Alex_Vance_Buku_Rekod_4B_Johor_Riau_Malay.pdf',
  },
];

export default function App() {
  const handleDownload = () => {
    EDITION_DOWNLOADS.forEach((item, index) => {
      window.setTimeout(() => {
        const link = document.createElement('a');
        link.href = item.href;
        link.download = item.filename;
        document.body.appendChild(link);
        link.click();
        link.remove();
      }, index * 300);
    });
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
