import React, { useState, useEffect } from 'react';
import { PatientData, DiagnosisHistory, DiagnosticListItem, LabResult, patientService } from '../services/patientService';
import BloodPressureChart from './BloodPressureChart';
import './PatientDashboard.css';

interface PatientDashboardProps {
  patientName?: string;
}

const PatientDashboard: React.FC<PatientDashboardProps> = ({ patientName = 'Jessica Taylor' }) => {
  const [patientData, setPatientData] = useState<PatientData | null>(null);
  const [allPatients, setAllPatients] = useState<PatientData[]>([]);
  const [diagnosisHistory, setDiagnosisHistory] = useState<DiagnosisHistory[]>([]);
  const [diagnosticList, setDiagnosticList] = useState<DiagnosticListItem[]>([]);
  const [labResults, setLabResults] = useState<LabResult[]>([]);
  const [selectedPatient, setSelectedPatient] = useState('Jessica Taylor');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchAllData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        // Fetch all patients
        const patients = await patientService.getAllPatients();
        setAllPatients(patients);
        
        // Fetch Jessica Taylor's data specifically
        const jessicaData = await patientService.getPatientData(patientName);
        setPatientData(jessicaData);
        
        // Fetch additional data for Jessica Taylor
        const diagnosis = await patientService.getDiagnosisHistory(patientName);
        setDiagnosisHistory(diagnosis);
        
        const diagnostics = await patientService.getDiagnosticList(patientName);
        setDiagnosticList(diagnostics);
        
        const labs = await patientService.getLabResults(patientName);
        setLabResults(labs);
        
      } catch (err) {
        setError('Failed to load patient data. Please try again.');
        console.error('Error fetching patient data:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllData();
  }, [patientName]);

  if (loading) {
    return (
      <div className="dashboard-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading patient data...</p>
        </div>
      </div>
    );
  }

  if (error || !patientData) {
    return (
      <div className="dashboard-container">
        <div className="error-message">
          <h2>Error</h2>
          <p>{error || 'Unable to load patient data'}</p>
          <button onClick={() => window.location.reload()} className="retry-button">
            Retry
          </button>
        </div>
      </div>
    );
  }

  const getLatestVitals = () => {
    if (!diagnosisHistory || diagnosisHistory.length === 0) return null;
    return diagnosisHistory[diagnosisHistory.length - 1];
  };

  const latestVitals = getLatestVitals();
  
  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('').toUpperCase();
  };

  return (
    <div className="healthcare-dashboard">
      {/* Header */}
      <header className="dashboard-header">
        <div className="logo">
          <div className="logo-icon">🏥</div>
          <span className="logo-text">Tech Care</span>
        </div>
        <nav className="main-nav">
          <button className="nav-item">📊 Overview</button>
          <button className="nav-item active">👥 Patients</button>
          <button className="nav-item">📅 Schedule</button>
          <button className="nav-item">💬 Message</button>
          <button className="nav-item">💳 Transactions</button>
        </nav>
        <div className="user-profile">
          <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=40&h=40&fit=crop&crop=face" alt="Dr Jose Simmons" className="profile-avatar" />
          <div className="profile-info">
            <span className="profile-name">Dr Jose Simmons</span>
            <span className="profile-title">General Practitioner</span>
          </div>
          <button className="settings-btn">⚙️</button>
          <button className="more-btn">⋮</button>
        </div>
      </header>

      <div className="dashboard-main">
        {/* Patients List */}
        <aside className="patients-sidebar">
          <div className="sidebar-header">
            <h2>Patients</h2>
            <button className="search-btn">🔍</button>
          </div>
          <div className="patients-list">
            {allPatients.map((patient, index) => (
              <div 
                key={index} 
                className={`patient-item ${patient.name === selectedPatient ? 'active' : ''}`}
                onClick={() => setSelectedPatient(patient.name)}
              >
                <div className="patient-avatar">{getInitials(patient.name)}</div>
                <div className="patient-info">
                  <span className="patient-name">{patient.name}</span>
                  <span className="patient-age">{patient.age}, {patient.gender}</span>
                </div>
                <button className="patient-menu">⋮</button>
              </div>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="main-content">
          <div className="diagnosis-section">
            <h2>Diagnosis History</h2>
            
            {/* Blood Pressure Chart */}
            <div className="chart-container">
              <div className="chart-header">
                <h3>Blood Pressure</h3>
                <select className="time-filter">
                  <option>Last 6 months</option>
                  <option>Last 3 months</option>
                  <option>Last month</option>
                </select>
              </div>
              <BloodPressureChart readings={diagnosisHistory} />
            </div>

            {/* Vital Signs Cards */}
            <div className="vital-signs">
              <div className="vital-card respiratory">
                <div className="vital-icon">🫁</div>
                <div className="vital-info">
                  <span className="vital-label">Respiratory Rate</span>
                  <span className="vital-value">{latestVitals?.respiratory_rate?.value || '--'} bpm</span>
                  <span className="vital-status">{latestVitals?.respiratory_rate?.levels || 'Normal'}</span>
                </div>
              </div>
              <div className="vital-card temperature">
                <div className="vital-icon">🌡️</div>
                <div className="vital-info">
                  <span className="vital-label">Temperature</span>
                  <span className="vital-value">{latestVitals?.temperature?.value || '--'}°F</span>
                  <span className="vital-status">{latestVitals?.temperature?.levels || 'Normal'}</span>
                </div>
              </div>
              <div className="vital-card heart-rate">
                <div className="vital-icon">❤️</div>
                <div className="vital-info">
                  <span className="vital-label">Heart Rate</span>
                  <span className="vital-value">{latestVitals?.heart_rate?.value || '--'} bpm</span>
                  <span className="vital-status">{latestVitals?.heart_rate?.levels || 'Normal'}</span>
                </div>
              </div>
            </div>

            {/* Diagnostic List */}
            <div className="diagnostic-list">
              <h3>Diagnostic List</h3>
              <table className="diagnostic-table">
                <thead>
                  <tr>
                    <th>Problem/Diagnosis</th>
                    <th>Description</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {diagnosticList.map((item, index) => (
                    <tr key={index}>
                      <td>{item.name}</td>
                      <td>{item.description}</td>
                      <td>
                        <span className={`status ${item.status.toLowerCase().replace(' ', '-')}`}>
                          {item.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </main>

        {/* Patient Details Sidebar */}
        <aside className="patient-details">
          <div className="patient-profile">
            <img src={patientData?.profile_picture || "https://images.unsplash.com/photo-1494790108755-2616b612b786?w=200&h=200&fit=crop&crop=face"} alt={patientData?.name || "Patient"} className="patient-photo" />
            <h3>{patientData?.name || 'Patient Name'}</h3>
            
            <div className="patient-info-list">
              <div className="info-item">
                <span className="info-icon">📅</span>
                <div className="info-content">
                  <span className="info-label">Date Of Birth</span>
                  <span className="info-value">{patientData?.date_of_birth || 'N/A'}</span>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">👤</span>
                <div className="info-content">
                  <span className="info-label">Gender</span>
                  <span className="info-value">{patientData?.gender || 'N/A'}</span>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">📞</span>
                <div className="info-content">
                  <span className="info-label">Contact Info</span>
                  <span className="info-value">{patientData?.phone_number || 'N/A'}</span>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">🚨</span>
                <div className="info-content">
                  <span className="info-label">Emergency Contacts</span>
                  <span className="info-value">{patientData?.emergency_contact || 'N/A'}</span>
                </div>
              </div>
              <div className="info-item">
                <span className="info-icon">🏥</span>
                <div className="info-content">
                  <span className="info-label">Insurance Provider</span>
                  <span className="info-value">{patientData?.insurance_type || 'N/A'}</span>
                </div>
              </div>
            </div>
            
            <button className="show-info-btn">Show All Information</button>
          </div>

          <div className="lab-results">
            <h3>Lab Results</h3>
            <div className="lab-list">
              {labResults.map((lab, index) => (
                <div key={index} className="lab-item">
                  <span className="lab-name">{lab.name}</span>
                  <button className="download-btn">⬇️</button>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
};

export default PatientDashboard;