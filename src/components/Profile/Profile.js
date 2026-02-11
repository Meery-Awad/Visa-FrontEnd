import { useState } from "react";
import PersonCard from "./PersonCard";
import EventCard from "./EventCard";

import "./Profile.scss";
import AddMember from "./AddMember";
import './AddMember.scss'
import AddEvent from "./AddEvent";

const Profile = () => {


    const [persons, setPersons] = useState([
        { id: 1, name: "Ahmad", relation: "Brother", image: "" },
        { id: 2, name: "Sara", relation: "Sister", image: "" },
        { id: 3, name: "Omar", relation: "Cousin", image: "" }
    ]);

    const [events] = useState([
        { id: 1, title: "Family Dinner", guests: 5, image: "" },
        { id: 2, title: "Wedding", guests: 20, image: "" }
    ]);


    const [showMemberModal, setShowMemberModal] = useState(false);
    const [showEventModal, setEventModal] = useState(false);


    const handleAddMember = (newMember) => {

        const memberWithId = {
            ...newMember,
            id: persons.length + 1
        };

        setPersons([...persons, memberWithId]);
    };
     const handleAddEvent = (newEvent) => {

        const EventWithId = {
            ...newEvent,
            id: persons.length + 1
        };

        setPersons([...persons, EventWithId]);
    };

    return (
        <div className="profile">

            <div className="profile-header">
                <div className="user-info">
                    <img
                        src="https://i.pravatar.cc/150"
                        className="profile-image"
                    />

                    <div className="text">
                        <h2>Ahmad Ali</h2>
                        <p>email@example.com</p>
                    </div>
                </div>
            </div>

            <div className="stats">
                <div className="box">
                    <span>{persons.length}</span>
                    <p>Family Members</p>
                </div>

                <div className="box">
                    <span>{events.length}</span>
                    <p>Events</p>
                </div>
            </div>

            <div className="actions">


                <button
                    className="primary"
                    onClick={() => setShowMemberModal(true)}
                >
                    Add Member
                </button>

                <button className="secondary"
                    onClick={() => setEventModal(true)}
                >
                    Add Event
                </button>
            </div>

            <div className="section">
                <h3>
                    <i className="fa-solid fa-users"></i>
                    Family Members
                </h3>

                <div className="grid">
                    {persons.map((p) => (
                        <PersonCard key={p.id} person={p} />
                    ))}
                </div>
            </div>

            <div className="section">
                <h3>
                    <i className="fa-solid fa-handshake-angle"></i>
                    Family Events
                </h3>

                <div className="grid">
                    {events.map((e) => (
                        <EventCard key={e.id} event={e} />
                    ))}
                </div>
            </div>


            <AddMember
                modalIsOpen={showMemberModal}
                setModalIsOpen={setShowMemberModal}
                onSave={handleAddMember}
            />
             <AddEvent
                modalIsOpen={showEventModal}
                setModalIsOpen={setEventModal}
                onSave={handleAddEvent}
            />

        </div>
    );
};

export default Profile;
