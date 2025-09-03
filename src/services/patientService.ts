import axios from 'axios';

// Types for patient data based on Coalition Technologies API
export interface DiagnosisHistory {
  month: string;
  year: number;
  blood_pressure: {
    systolic: {
      value: number;
      levels: string;
    };
    diastolic: {
      value: number;
      levels: string;
    };
  };
  heart_rate: {
    value: number;
    levels: string;
  };
  respiratory_rate: {
    value: number;
    levels: string;
  };
  temperature: {
    value: number;
    levels: string;
  };
}

export interface DiagnosticListItem {
  name: string;
  description: string;
  status: string;
}

export interface LabResult {
  name: string;
  value: string;
  status: string;
}

export interface PatientData {
  name: string;
  gender: string;
  age: number;
  profile_picture: string;
  date_of_birth: string;
  phone_number: string;
  emergency_contact: string;
  insurance_type: string;
  diagnosis_history: DiagnosisHistory[];
  diagnostic_list: DiagnosticListItem[];
  lab_results: LabResult[];
}

class PatientService {
  private baseURL = 'https://fedskillstest.coalitiontechnologies.workers.dev';
  private username = 'coalition';
  private password = 'skills-test';
  
  // Create Basic Auth header
  private getAuthHeader() {
    const credentials = btoa(`${this.username}:${this.password}`);
    return {
      'Authorization': `Basic ${credentials}`,
      'Content-Type': 'application/json'
    };
  }

  // Get all patients data
  async getAllPatients(): Promise<PatientData[]> {
    try {
      const response = await axios.get(`${this.baseURL}`, {
        headers: this.getAuthHeader()
      });
      return response.data;
    } catch (error) {
      console.error('Error fetching patients data:', error);
      throw error;
    }
  }

  // Get specific patient data (Jessica Taylor)
  async getPatientData(patientName: string = 'Jessica Taylor'): Promise<PatientData | null> {
    try {
      const allPatients = await this.getAllPatients();
      const patient = allPatients.find(p => p.name === patientName);
      return patient || null;
    } catch (error) {
      console.error('Error fetching patient data:', error);
      throw error;
    }
  }

  // Get diagnosis history for a patient
  async getDiagnosisHistory(patientName: string = 'Jessica Taylor'): Promise<DiagnosisHistory[]> {
    try {
      const patientData = await this.getPatientData(patientName);
      return patientData?.diagnosis_history || [];
    } catch (error) {
      console.error('Error fetching diagnosis history:', error);
      throw error;
    }
  }

  // Get diagnostic list for a patient
  async getDiagnosticList(patientName: string = 'Jessica Taylor'): Promise<DiagnosticListItem[]> {
    try {
      const patientData = await this.getPatientData(patientName);
      return patientData?.diagnostic_list || [];
    } catch (error) {
      console.error('Error fetching diagnostic list:', error);
      throw error;
    }
  }

  // Get lab results for a patient
  async getLabResults(patientName: string = 'Jessica Taylor'): Promise<LabResult[]> {
    try {
      const patientData = await this.getPatientData(patientName);
      return patientData?.lab_results || [];
    } catch (error) {
      console.error('Error fetching lab results:', error);
      throw error;
    }
  }
}

export const patientService = new PatientService();
export default patientService;