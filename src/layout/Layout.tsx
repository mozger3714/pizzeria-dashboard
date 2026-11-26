import Header from './Header';
import Sidebar from './Sidebar';
import Footer from './Footer';
import LayoutWrapper from './LayoutWrapper';
import ScrollToTop from '../components/ScrollToTop';

export default function Layout(props: any) {
  return (
    <LayoutWrapper>
      <Header
        user={props.user}
        role={props.role}
        onLogout={props.onLogout}
        apiUrl={props.apiUrl}
      />
      <div style={{ display: 'flex' }}>
        <Sidebar user={props.user} role={props.role} />
        <main className="main-content" style={{ flexGrow: 1, padding: 36, marginTop: 96 }}>
          {props.children}
        </main>
      </div>
      <ScrollToTop />
      <Footer />
    </LayoutWrapper>
  );
}
