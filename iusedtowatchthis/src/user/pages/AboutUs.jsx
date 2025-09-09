
import { useEffect, useState } from 'react';
import axios from 'axios';

const AboutUs = () => {
    const apibaseUrl = import.meta.env.VITE_API_BASE_URL;
    const [aboutUsData, setAboutUsData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Fetch About Us data from the API
        axios.get(`${apibaseUrl}/about/`)  // Make sure the URL matches the path in your Django app
            .then(response => {
                setAboutUsData(response.data);  // Set the data to the state
                setLoading(false);  // Set loading to false when the data is fetched
            })
            .catch(error => {
                console.error('There was an error fetching the About Us data!', error);
                setLoading(false);
            });
    }, []);

    if (loading) {
        return <div>Loading...</div>;  // Show loading while fetching data
    }

    if (!aboutUsData) {
        return <div>No data available</div>;  // In case no data is returned
    }
    
    return (
        <div>
            <section className="topSpacing">
                <div className="container">
                    <div className="title shadow">
                        <h1 className="fw-bold">{aboutUsData.page_title}</h1>
                    </div>
                    <div className="containerBg shadow">
                        <div className="row">
                            <div className="col-lg-6 m-auto">
                                <h3>{aboutUsData.title}</h3>
                                <h5>{aboutUsData.introduction}</h5>
                                <p className="text-secondary">
                                    {aboutUsData.history}
                                </p>
                                <p className="text-secondary">
                                    {aboutUsData.bell_bottom_quote}
                                </p>
                                <p className="text-secondary">
                                    {aboutUsData.mission_statement}
                                </p>
                            </div>
                            <div className="col-lg-1"></div>
                            <div className="col-lg-5">
                                <img src={aboutUsData.image} alt="About Us" width="100%" />
                            </div>
                        </div>
                        <h2 className="text-center">{aboutUsData.hadding}</h2>
                        <h3 className="text-center text-secondary">
                        {aboutUsData.description}
                        </h3>
                        <div className="row justify-content-center mt-5">
                            {/* Mike F Card */}
                            <div className="col-lg-5">
                                <div className="card">
                                    <div className="card-body">
                                        <img src={aboutUsData.mike_f_image} alt="Mike Frighetto" width="100%" />
                                        <h3 className="text-center pt-3">{aboutUsData.mike_f_name}</h3>
                                        <h4 className="text-center text-secondary">{aboutUsData.mike_f_role}</h4>
                                    </div>
                                </div>
                                <div className="text-center pt-4">
                                    <p><strong>{aboutUsData.mike_f_introduction}</strong></p>
                                    <p className="text-secondary">{aboutUsData.mike_f_history}</p>
                                    <p className="text-secondary">{aboutUsData.mike_f_bell_bottom_quote}</p>
                                </div>
                            </div>
                            {/* Mike S Card */}
                            <div className="col-lg-5">
                                <div className="card">
                                    <div className="card-body">
                                        <img src={aboutUsData.mike_s_image} width="100%" alt="Mike Sullivan" />
                                        <h3 className="text-center pt-3">{aboutUsData.mike_s_name}</h3>
                                        <h4 className="text-center text-secondary">{aboutUsData.mike_s_role}</h4>
                                    </div>
                                </div>
                                <div className="text-center pt-4">
                                    <p><strong>{aboutUsData.mike_s_introduction}</strong></p>
                                    <p className="text-secondary">{aboutUsData.mike_s_history}</p>
                                    <p className="text-secondary">{aboutUsData.mike_s_bell_bottom_quote}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default AboutUs;
