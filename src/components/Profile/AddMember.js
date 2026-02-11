import React, { useState } from "react";
import Modal from "react-bootstrap/Modal";
import Button from "react-bootstrap/Button";
import "./AddMember.scss";

const AddMember = ({ modalIsOpen, setModalIsOpen, onSave }) => {
  const [step, setStep] = useState(1);

  const [form, setForm] = useState({
    name: "",
    relation: "",
    location: "",
    birthDate: "",
    deathDate: "",
    isAlive: true,
    email: "",
    phone: "",
    description: "",
    media: [] 
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({ ...form, [name]: value });
  };

  const handleCheckbox = () => {
    setForm({ ...form, isAlive: !form.isAlive, deathDate: "" });
  };

  const handleNext = () => setStep(2);
  const handleBack = () => setStep(1);

  const handleMediaChange = (e) => {
    const filesArray = Array.from(e.target.files).map((file) => ({
      file,
      preview: URL.createObjectURL(file)
    }));
    setForm({ ...form, media: [...form.media, ...filesArray] });
  };

  const handleRemoveMedia = (index) => {
    const updated = [...form.media];
    // release object URL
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
      relation: "",
      location: "",
      birthDate: "",
      deathDate: "",
      isAlive: true,
      email: "",
      phone: "",
      description: "",
      media: []
    });
  };

  return (
    <Modal
      show={modalIsOpen}
      onHide={() => setModalIsOpen(false)}
      className="AddMemberModal"
    >
      <Modal.Header closeButton>
        <Modal.Title>Add Family Member</Modal.Title>
      </Modal.Header>

      <div className="stepper">
        <div className={`step ${step === 1 ? "active" : ""}`}>
          <span className="step-number">1</span>
          <span className="step-label">Basic Info</span>
        </div>
        <div className={`step ${step === 2 ? "active" : ""}`}>
          <span className="step-number">2</span>
          <span className="step-label">Photos & Videos</span>
        </div>
      </div>

      <Modal.Body>
        {step === 1 && (
          <>
            <label>Full Name</label>
            <input
              className="form-control"
              placeholder="Full Name"
              name="name"
              value={form.name}
              onChange={handleChange}
            />

            <label>Relation</label>
            <select
              className="form-control"
              name="relation"
              value={form.relation}
              onChange={handleChange}
            >
              <option value="">Select Relation</option>
              <option>Father</option>
              <option>Mother</option>
              <option>Brother</option>
              <option>Sister</option>
              <option>Cousin</option>
              <option>Uncle</option>
              <option>Aunt</option>
            </select>

            <label>Current Location</label>
            <input
              className="form-control"
              placeholder="Current Location"
              name="location"
              value={form.location}
              onChange={handleChange}
            />

            <label>Birth Date</label>
            <input
              type="date"
              className="form-control"
              name="birthDate"
              value={form.birthDate}
              onChange={handleChange}
            />

            <div className="alive-check">
              <input
                type="checkbox"
                checked={form.isAlive}
                onChange={handleCheckbox}
              />
              <span>Still Alive</span>
            </div>

            {!form.isAlive && (
              <>
                <label>Death Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="deathDate"
                  value={form.deathDate}
                  onChange={handleChange}
                />
              </>
            )}

            <label>Email</label>
            <input
              className="form-control"
              placeholder="Email"
              name="email"
              value={form.email}
              onChange={handleChange}
            />

            <label>Phone Number</label>
            <input
              className="form-control"
              placeholder="Phone Number"
              name="phone"
              value={form.phone}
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
        {step === 2 && (
          <Button variant="secondary" onClick={handleBack}>
            Back
          </Button>
        )}
        {step === 1 && (
          <Button variant="primary" onClick={handleNext}>
            Next
          </Button>
        )}
        {step === 2 && (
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

export default AddMember;
