import { useNavigate } from "react-router-dom";

import React, { useState } from 'react'
import FormResult from './FormResult';

function PetAdoptionForm() {

    //! navigation
    const navigate = useNavigate();

    const [form, setForm] = useState([])
    const [petName, setPetName] = useState('');
    const [petType, setPetType] = useState('');
    const [breed, setBreed] = useState('');
    const [yourName, setYourName] = useState('');
    const [email, setEmail] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('')

    // const formComponent = form.map((adopter, index) => <FormResult
    //     key={index}
    //     petName={adopter.petName}
    //     petType={adopter.petType}
    //     breed={adopter.breed}
    //     yourName={adopter.yourName}
    //     email={adopter.email}
    //     phoneNumber={adopter.phoneNumber}
        
    // />)

    function formSubmit(){
        const formData = {petName, petType, breed, email, yourName, phoneNumber}

        setForm([...form, formData])

        // reset
        setPetName('')
        setPetType('')
        setBreed('')
        setYourName('')
        setEmail('')
        setPhoneNumber('')
        
        //! Navigate to the other page
        navigate("/results", { state: formData });
    }

    const styles = {
        container: {
            maxWidth: '600px',
            margin: '40px auto',
            padding: '30px',
            fontFamily: 'Arial, sans-serif',
            backgroundColor: '#ffffff',
            borderRadius: '8px',
            boxShadow: '0 2px 10px rgba(0,0,0,0.1)'
        },
        heading: {
            textAlign: 'center',
            color: '#333',
            marginBottom: '30px',
            fontSize: '28px'
        },
        inputGroup: {
            marginBottom: '20px'
        },
        label: {
            display: 'block',
            marginBottom: '8px',
            fontWeight: '600',
            color: '#333',
            fontSize: '14px'
        },
        input: {
            width: '100%',
            padding: '12px',
            border: '1px solid #ddd',
            borderRadius: '6px',
            fontSize: '15px',
            boxSizing: 'border-box',
            transition: 'border-color 0.3s'
        },
        button: {
            width: '100%',
            padding: '14px',
            backgroundColor: '#4CAF50',
            color: 'white',
            border: 'none',
            borderRadius: '6px',
            fontSize: '16px',
            fontWeight: '600',
            cursor: 'pointer',
            marginTop: '10px',
            transition: 'background-color 0.3s'
        },
        resultsContainer: {
            marginTop: '40px'
        }
    };

    return (
        <div style={{backgroundColor: '#f5f5f5', minHeight: '100vh', padding: '20px'}}>
            <div style={styles.container}>
            <div>
                <h1 style={styles.heading}>Pet Adoption Form</h1>
            </div>

            <div style={styles.inputGroup}>
                <label style={styles.label} htmlFor="petName">Pet Name</label>
                <input 
                    style={styles.input}
                    type="text" 
                    placeholder='Pet Name'
                    value={petName}
                    onChange={(e) => setPetName(e.target.value)}
                />
            </div>

            <div style={styles.inputGroup}>
                <label style={styles.label} htmlFor="petType">Pet Type</label>
                <select
                    style={styles.input}
                    id="petType"
                    value={petType}
                    onChange={(e) => setPetType(e.target.value)}
                >
                    <option value="">Select Pet Type</option>
                    <option value="Dog">Dog</option>
                    <option value="Cat">Cat</option>
                    <option value="Bird">Bird</option>
                    <option value="Other">Other</option>
                </select>
            </div>
            
            <div style={styles.inputGroup}>
                <label style={styles.label} htmlFor="breed">Breed</label>
                <input 
                    style={styles.input}
                    type="text" 
                    placeholder='Breed'
                    value={breed}
                    onChange={(e) => setBreed(e.target.value)}
                />
            </div>
            
            <div style={styles.inputGroup}>
                <label style={styles.label} htmlFor="yourName">Your Name</label>
                <input 
                    style={styles.input}
                    type="text" 
                    placeholder='Your Name'
                    value={yourName}
                    onChange={(e) => setYourName(e.target.value)}
                />
            </div>

            <div style={styles.inputGroup}>
                <label style={styles.label} htmlFor="email">Email</label>
                <input 
                    style={styles.input}
                    type="email" 
                    placeholder='Email'
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                />
            </div>

            <div style={styles.inputGroup}>
                <label style={styles.label} htmlFor="phoneNumber">Phone Number</label>
                <input 
                    style={styles.input}
                    type="number" 
                    placeholder='Number'
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                />
            </div>

            
            <button style={styles.button} onClick={formSubmit}>Submit</button>

            {/* <div style={styles.resultsContainer}>
                {formComponent}
            </div> */}

        </div>
        </div>
    )
}

export default PetAdoptionForm