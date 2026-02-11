import React, { useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import "./AddMember.scss";
import './AddEvent.scss'

const usersList = [
    "Ali", "Sara", "Omar", "Mona", "Yousef", "Rana", "Khaled"
];

const AddEvent = ({ modalIsOpen, setModalIsOpen, onSave }) => {
    const [step, setStep] = useState(1);

    const [form, setForm] = useState({
        name: "",
        location: "",
        startDate: "",
        endDate: "",
        description: "",
        membersOption: "", 
        selectedMembers: [],
        media: []
    });

    const [search, setSearch] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setForm({ ...form, [name]: value });
    };

    const handleMembersOption = (e) => {
        setForm({ ...form, membersOption: e.target.value, selectedMembers: [] });
    };

    const handleMemberCheck = (member) => {
        let updated = [...form.selectedMembers];
        if (updated.includes(member)) {
            updated = updated.filter((m) => m !== member);
        } else {
            updated.push(member);
        }
        setForm({ ...form, selectedMembers: updated });
    };

    const handleMediaChange = (e) => {
        const filesArray = Array.from(e.target.files).map((file) => ({
            file,
            preview: URL.createObjectURL(file)
        }));
        setForm({ ...form, media: [...form.media, ...filesArray] });
    };

    const handleRemoveMedia = (index) => {
        const updated = [...form.media];
        URL.revokeObjectURL(updated[index].preview);
        updated.splice(index, 1);
        setForm({ ...form, media: updated });
    };

    const handleSubmit = () => {
        onSave(form);
        setModalIsOpen(false);
        setStep(1);

        form.media.forEach((m) => URL.revokeObjectURL(m.preview));
        setForm({
            name: "",
            location: "",
            startDate: "",
            endDate: "",
            description: "",
            membersOption: "",
            selectedMembers: [],
            media: []
        });
        setSearch("");
    };

    const filteredUsers = usersList.filter((u) =>
        u.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <Modal
            show={modalIsOpen}
            onHide={() => setModalIsOpen(false)}
            className="AddEvent"
        >
            <Modal.Header closeButton>
                <Modal.Title>Add Family Event</Modal.Title>
            </Modal.Header>

            <div className="stepper">
                <div className={`step ${step === 1 ? "active" : ""}`}>
                    <span className="step-number">1</span>
                    <span className="step-label">Basic Info</span>
                </div>
                <div className={`step ${step === 2 ? "active" : ""}`}>
                    <span className="step-number">2</span>
                    <span className="step-label">Event Members</span>
                </div>
                <div className={`step ${step === 3 ? "active" : ""}`}>
                    <span className="step-number">3</span>
                    <span className="step-label">Photos & Videos</span>
                </div>
            </div>

            <Modal.Body>
                {step === 1 && (
                    <>
                        <label>Event Name</label>
                        <input
                            className="form-control"
                            placeholder="Event Name"
                            name="name"
                            value={form.name}
                            onChange={handleChange}
                        />
                        <label>Event Location</label>
                        <input
                            className="form-control"
                            placeholder="Location"
                            name="location"
                            value={form.location}
                            onChange={handleChange}
                        />
                        <label>Start Date</label>
                        <input
                            type="date"
                            className="form-control"
                            name="startDate"
                            value={form.startDate}
                            onChange={handleChange}
                        />
                        <label>End Date</label>
                        <input
                            type="date"
                            className="form-control"
                            name="endDate"
                            value={form.endDate}
                            onChange={handleChange}
                        />
                        <label>Description</label>
                        <textarea
                            className="form-control"
                            placeholder="Description"
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                        />
                    </>
                )}

                {step === 2 && (
                    <>
                        <label>Event Members Option</label>
                        <select
                            className="form-control"
                            value={form.membersOption}
                            onChange={handleMembersOption}
                        >
                            <option value="">Select Option</option>
                            <option value="all">All Members</option>
                            <option value="add">Add Specific Members</option>
                            <option value="exclude">Exclude Specific Members</option>
                        </select>

                        {(form.membersOption === "add" || form.membersOption === "exclude") && (
                            <div className="members-step2">
                                <div className="members-search">
                                    <input
                                        className="form-control mt-2"
                                        placeholder="Search Members..."
                                        value={search}
                                        onChange={(e) => setSearch(e.target.value)}
                                    />
                                    <div className="members-list mt-2" style={{ maxHeight: 200, overflowY: "auto" }}>
                                        {filteredUsers.map((user) => (
                                            <div key={user} className="form-check">
                                                <input
                                                    type="checkbox"
                                                    className="form-check-input"
                                                    id={user}
                                                    checked={form.selectedMembers.includes(user)}
                                                    onChange={() => handleMemberCheck(user)}
                                                />
                                                <label className="form-check-label" htmlFor={user}>
                                                    {user}
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}
                    </>
                )}

                {step === 3 && (
                    <>
                        <label>Upload Photos & Videos</label>
                        <input
                            type="file"
                            multiple
                            accept="image/*,video/*"
                            onChange={handleMediaChange}
                        />
                        {form.media.length > 0 && (
                            <div className="media-preview">
                                {form.media.map((m, i) => (
                                    <div key={i} className="media-item">
                                        {m.file.type.startsWith("image/") ? (
                                            <img src={m.preview} alt="preview" className="media" />
                                        ) : (
                                            <video src={m.preview} className="media" controls />
                                        )}
                                        <button
                                            type="button"
                                            className="remove-btn"
                                            onClick={() => handleRemoveMedia(i)}
                                        >
                                            ✖
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </>
                )}
            </Modal.Body>

            <Modal.Footer>
                {step > 1 && (
                    <Button variant="secondary" onClick={() => setStep(step - 1)}>
                        Back
                    </Button>
                )}
                {step < 3 && (
                    <Button variant="primary" onClick={() => setStep(step + 1)}>
                        Next
                    </Button>
                )}
                {step === 3 && (
                    <Button variant="success" onClick={handleSubmit}>
                        Save 
                    </Button>
                )}
                <Button variant="secondary" onClick={() => setModalIsOpen(false)}>
                    Close
                </Button>
            </Modal.Footer>
        </Modal>
    );
};

export default AddEvent;
