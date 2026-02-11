import React, { useEffect } from "react";
import "./Aboutus.scss";
import familyImage from "../../../imgs/tree.jpg";
import { WOW } from "wowjs";

const About = () => {

    useEffect(() => {
        new WOW().init();

    }, []);
    

    return (
        <section className="about">
            <div className="about__content">

                <div className="about__text wow animate__animated animate__fadeInRight">
                    <h1>About Our Family Tree Platform</h1>

                    <p>
                        Our platform allows users to build and manage their family tree
                        by adding relatives, tracking important events, and documenting
                        life milestones including birthdays, celebrations, and memorial dates , Videos , Photos.
                    </p>

                    <p>
                        Family members receive notifications for upcoming events and
                        can send messages directly through the platform, helping families
                        stay connected and celebrate together no matter where they are.
                    </p>
                </div>

                <div className="about__image wow animate__animated animate__fadeInLeft">
                    <img src={familyImage} alt="Family Tree" />
                </div>

            </div>
        </section>
    );
};

export default About;
