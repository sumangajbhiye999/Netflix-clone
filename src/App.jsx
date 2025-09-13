import Footer from "./Component/Footer";
import Nav from "./Component/Nav";
import Questions from "./Component/Questions";
import Reasons from "./Component/Reasons";
import Subscription from "./Component/Subscription";
import Trends from "./Component/Trends";

const App = () => {
  return (
    <div className="bg-black px-30 text-white">
      <Nav />
      <Trends />
      <Reasons />
      <Questions />
      <Subscription />
      <Footer />
    </div>
  );
};

export default App;
