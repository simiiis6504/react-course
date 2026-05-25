import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from 'react';
import initialContacts from './data/initialContacts';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import AddContact from './components/AddContact';
import ContactList from './components/ContactList';
import ContactDetails from './components/ContactDetails';
import NotFound from "./pages/NotFound";

function App() {
  const [contacts, setContacts] = useState(initialContacts);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.body.classList.add('dark');
    } else {
      document.body.classList.remove('dark');
    }
  }, [isDark]);

  const toggleTheme = () => setIsDark(!isDark);

  const addContact = (newContact) => {
    setContacts(prev => [{ ...newContact, id: Date.now().toString() }, ...prev]);
  };

  const deleteContact = (id) => {
    setContacts(prev => prev.filter(c => c.id !== id));
  };

  const editContact = (updatedContact) => {
    setContacts(prev => prev.map(c => c.id === updatedContact.id ? updatedContact : c));
  };

  return (
    <BrowserRouter>
      <Navbar toggleTheme={toggleTheme} isDark={isDark} />
      <main style={{ paddingTop: 'var(--nav-height)', minHeight: '100vh' }}>
        <Routes>
          <Route path="/" element={<Home contacts={contacts} />} />
          <Route path="/add" element={<AddContact addContact={addContact} />} />
          <Route path="/contacts" element={<ContactList contacts={contacts} deleteContact={deleteContact} editContact={editContact} />} />
          <Route path="/contacts/:id" element={<ContactDetails contacts={contacts} />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;