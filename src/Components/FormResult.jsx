import React from 'react'
import { useNavigate } from 'react-router-dom';

function FormResult({petName, petType, breed, email, yourName, phoneNumber}) {

  const styles = {
    container: {
      backgroundColor: '#f5f5f5',
      minHeight: '100vh',
      padding: '20px',
      margin: '-8px'
    },
    header: {
      textAlign: 'center',
      color: '#333',
      marginBottom: '30px'
    },
    button: {
      padding: '12px 24px',
      backgroundColor: '#4CAF50',
      color: 'white',
      border: 'none',
      borderRadius: '8px',
      fontSize: '15px',
      fontWeight: '600',
      cursor: 'pointer',
      marginBottom: '30px',
      display: 'block',
      margin: '0 auto 30px'
    },
    tableContainer: {
      maxWidth: '1200px',
      margin: '0 auto',
      overflowX: 'auto'
    },
    table: {
      width: '100%',
      borderCollapse: 'collapse',
      backgroundColor: '#ffffff',
      borderRadius: '10px',
      overflow: 'hidden',
      boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
    },
    th: {
      backgroundColor: '#4CAF50',
      color: '#ffffff',
      padding: '14px',
      textAlign: 'left',
      fontWeight: '600',
      fontSize: '15px',
      borderBottom: '2px solid #ddd'
    },
    td: {
      padding: '14px',
      color: '#333',
      fontSize: '14px',
      borderBottom: '1px solid #ddd'
    }
  };

   const navigate = useNavigate();
   function goBackToForm(){
        navigate("/");
    }

  return (
    <div style={styles.container}>
      <div>
        <h1 style={styles.header}>Form Result Page</h1>
        <button style={styles.button} onClick={goBackToForm}>Go back to Form</button>
      </div>
      
      <div style={styles.tableContainer}>
        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Pet Name</th>
              <th style={styles.th}>Type</th>
              <th style={styles.th}>Breed</th>
              <th style={styles.th}>Email</th>
              <th style={styles.th}>Adopter Name</th>
              <th style={styles.th}>Phone</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td style={styles.td}>{petName}</td>
              <td style={styles.td}>{petType}</td>
              <td style={styles.td}>{breed}</td>
              <td style={styles.td}>{email}</td>
              <td style={styles.td}>{yourName}</td>
              <td style={styles.td}>{phoneNumber}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default FormResult