import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.js';
import 'aos/dist/aos.css';
import 'react-toastify/dist/ReactToastify.css';

import '../src/css/line-awesome.min.css';
import '../src/css/iconoir.css';
import '../src/css/fontawesome.min.css';
import '../src/css/animate.min.css';

import '../src/css/aixor-unit-test.css';
import '../src/css/style.css';
import '../src/css/responsive.css';
import '../src/css/fullpage-motion.css';

import Routers from "./Routers";
import { ToastContainer } from 'react-toastify';
import Dependency from './components/utilities/Dependency';
import RoutesScrollToTop from './components/utilities/RoutesScrollToTop';
import { useState } from 'react';
import Preloader from './components/utilities/Preloader';
import { ScrollToTopButton } from './components/utilities/ScrollToTopButton';

function App() {

  const [isLoading, setIsLoading] = useState(true);

  const handlePreloaderComplete = () => {
    setIsLoading(false);
  };

  return (
    <>
      <Dependency />
      {isLoading && <Preloader onComplete={handlePreloaderComplete} />}
      {!isLoading &&
        <>
          <Routers />
          <RoutesScrollToTop />
          <ScrollToTopButton />
          <ToastContainer />
        </>
      }
    </>
  )
}

export default App
