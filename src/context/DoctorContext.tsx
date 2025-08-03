import { createContext, useState, useEffect } from "react";
import type { ReactNode } from "react";

export interface Doctor {
  id: string;
  name: string;
  specialization: string;
  image: string;
  availability: boolean;
  bio: string;
}

interface DoctorContextType {
  doctors: Doctor[];
  getDoctorById: (id: string) => Doctor | undefined;
}

export const DoctorContext = createContext<DoctorContextType | undefined>(undefined);

export const DoctorProvider = ({ children }: { children: ReactNode }) => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);

  useEffect(() => {
    fetch("/doctors.json")
      .then((res) => res.json())
      .then((data) => setDoctors(data));
  }, []);

  const getDoctorById = (id: string) => {
    return doctors.find((doc) => doc.id === id);
  };

  return (
    <DoctorContext.Provider value={{ doctors, getDoctorById }}>
      {children}
    </DoctorContext.Provider>
  );
};
