import React from "react";
import Layout from "./layouts/Layout";
import HomePage from "./components/templates/HomePage";

const App = () => {
  return (
    <div>
      <Layout>
        <HomePage />
      </Layout>
    </div>
  );
};

export default App;
