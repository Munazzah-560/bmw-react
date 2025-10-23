import React from 'react';
import styles from './Home.module.css'

const Home = () => {
  return (
    <div className={styles.home}>
        <a href="">BMW i Drive</a>
        <p>An Evolution of Control and <br /> Intelligent Connectivity</p>
        <button>Read More</button>
    </div>
  );
}

export default Home;