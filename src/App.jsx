import React from 'react';
import Header from './components/Header/Header.jsx';
import Hero from './components/Hero/Hero.jsx';
import Approach from './components/Approach/Approach.jsx';
import Audience from './components/Audience/Audience.jsx';
import RegistrationForm from './components/RegistrationForm/RegistrationForm.jsx';
import Footer from './components/Footer/Footer.jsx';
import BackToTop from './components/BackToTop/BackToTop.jsx';
import styles from './styles/App.module.css';

export default function App() {
  return (
    <div className={styles.app}>
      <a className={styles.skipLink} href="#main">
        Skip to main content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <Approach />
        <Audience />
        <RegistrationForm />
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
}
