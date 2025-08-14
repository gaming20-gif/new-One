import React from "react";
import "./Home.css";
import { Link }  from "react-router-dom";
import FeaturedProducts from "./FeaturedProducts";
import { useEffect } from 'react';
import posthog from 'posthog-js';

const Home = () => {
  useEffect(() => {
    posthog.capture('local_test_event', {
      source: 'localhost',
    });
  }, []);

  return (
    <>
    <section id="hero">
      <h4>Trade-in offer</h4>
      <h2>Super value deals</h2>
      <h1>On all products</h1>
      <p>Crazy Deals & View Our Sales</p>
      <button type="button"> <Link className="link" to="/sales">sales</Link></button>
     
    </section>
      <FeaturedProducts/>
    </>
  );
};

export default Home;
