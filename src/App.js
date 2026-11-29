import React, { useEffect } from 'react';
import {
    HashRouter as Router,
    Routes,
    Route,
    Navigate,
    useLocation
} from 'react-router-dom';

import Homepage, {
    Navbar,
    Footer,
    AboutUs,
    EducationalTools,
    EducationalApproach,
    ContactUs,
    ProductDetails
} from './Homepage/Homepage';

import './App.css';

function ScrollManager() {
    const { pathname, hash } = useLocation();

    useEffect(() => {
        const frame = requestAnimationFrame(() => {
            if (hash) {
                const element = document.getElementById(
                    hash.substring(1)
                );

                if (element) {
                    element.scrollIntoView({
                        behavior: 'instant',
                        block: 'start'
                    });
                    return;
                }
            }

            window.scrollTo({
                top: 0,
                left: 0,
                behavior: 'instant'
            });
        });

        return () => cancelAnimationFrame(frame);
    }, [pathname, hash]);

    return null;
}

function App() {
    return (
        <Router>
            <ScrollManager />

            <div className="tb-site">
                <Navbar />

                <Routes>
                    <Route path="/" element={<Homepage />} />

                    <Route
                        path="/about-us"
                        element={<AboutUs />}
                    />

                    <Route
                        path="/educational-tools"
                        element={<EducationalTools />}
                    />

                    <Route
                        path="/educational-tools/:productId"
                        element={<ProductDetails />}
                    />

                    <Route
                        path="/our-educational-approach"
                        element={<EducationalApproach />}
                    />

                    <Route
                        path="/contact-us"
                        element={<ContactUs />}
                    />

                    {/* Redirect old links */}
                    <Route
                        path="/our-philosophy"
                        element={
                            <Navigate
                                to="/our-educational-approach"
                                replace
                            />
                        }
                    />

                    <Route
                        path="/how-it-works"
                        element={
                            <Navigate
                                to="/our-educational-approach"
                                replace
                            />
                        }
                    />

                    <Route
                        path="/for-parents"
                        element={
                            <Navigate
                                to="/our-educational-approach#for-parents"
                                replace
                            />
                        }
                    />

                    <Route
                        path="/for-professionals"
                        element={
                            <Navigate
                                to="/our-educational-approach#for-professionals"
                                replace
                            />
                        }
                    />

                    <Route
                        path="*"
                        element={<Navigate to="/" replace />}
                    />
                </Routes>

                <Footer />
            </div>
        </Router>
    );
}

export default App;