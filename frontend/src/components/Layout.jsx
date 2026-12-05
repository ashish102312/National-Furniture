import AnnouncementBar from './AnnouncementBar';
import Header from './Header';
import Footer from './Footer';
import QuickViewModal from './QuickViewModal';

export default function Layout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-ivory text-charcoal">
      <AnnouncementBar />
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
      <QuickViewModal />
    </div>
  );
}
