import type { Patient } from "../types";
import { PatientDetailItem } from '../components/PatientDetailItem'
import { usePatientStore } from "../store";
import { toast } from 'react-toastify';

type PatientDetailsProps = {
  patient : Patient
};

export function PatientDetails({ patient }: PatientDetailsProps) {

  const deletePatient = usePatientStore((state) => state.deletePatient)
  const getPatientById = usePatientStore((state) => state.getPatientById)
  const handleClick = () => {
    deletePatient(patient.id)
    toast.error('Paciente Eliminado')
  }
  return (
    <div className='mx-5 my-10 px-5 py-10 bg-white shadow-md rounded-xl'>
        <PatientDetailItem label = "ID" data = {patient.id}/>
        <PatientDetailItem label = "Nombre" data = {patient.name}/>
        <PatientDetailItem label = "Propietario" data = {patient.caretaker}/>
        <PatientDetailItem label = "Email" data = {patient.email}/>
        <PatientDetailItem label = "Fecha Alta" data = {patient.date.toString()}/>
        <PatientDetailItem label = "Sintomas" data = {patient.symptoms}/>

        <div className="flex justify-between gap-2 mt-10">
            <button onClick={() => getPatientById(patient.id)} type="button" className="py-2 px-8 bg-indigo-600 hover:bg-indigo-700 text-white font-bold uppercase rounded-lg"> Editar </button>
            <button onClick={handleClick} type="button" className="py-2 px-8 bg-red-600 hover:bg-red-700 text-white font-bold uppercase rounded-lg"> Eliminar </button>
        </div>
    </div>
  );
}
