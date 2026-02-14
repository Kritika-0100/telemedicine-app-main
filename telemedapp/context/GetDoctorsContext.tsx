"use client";
import React, { createContext, useContext, useEffect, useState } from "react";

type Doctor = {
  id: string;
  name: string;
  title: string;
  nearestApp: string;
  fees60min: number;
  fees30min: number;
  interests: string[];
  rating: number;
  numReviews: number;
  language: string[];
  speciality: string;
  gender: string;
  todayDate: string;
  thisWeek: string;
  dateRange1: string;
  dateRange2: string;
  country: string[];
  sort: string;
  isOnline: string;
};
interface DoctorContextProps {
  doctors: Doctor[];
  isLoading: boolean;
  error: string | null;
  fetchDoctors: () => void;
}

const DoctorContext = createContext<DoctorContextProps | undefined>(undefined);

export const DoctorProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const fetchDoctors = async () => {
    try {
      setIsLoading(true);
      // const response = await fetch(
      //   `${process.env.NEXT_PUBLIC_SERVER_NAME}/patient/home`,
      //   {
      //     headers: {
      //       "Content-Type": "application/json",
      //     },
      //   }
      // );

      // if (!response.ok) {
      //   throw new Error("Failed to fetch doctors");
      // }
      // const data = await response.json();

      const data: Doctor[] = [
        {
          id: "1",
          name: "Dr. Manmohan Singh",
          title: "Psychiatrist",
          nearestApp: "2024-10-01",
          rating: 4.5,
          fees60min: 150,
          fees30min: 100,
          numReviews: 50,
          interests: ["Depression", "Anxiety", "Stress", "Relationships"],
          speciality: "Mental Health",
          gender: "Male",
          todayDate: "2024-12-18",
          thisWeek: "2024-12-18 to 2024-12-24",
          dateRange1: "2024-12-01 to 2024-12-07",
          dateRange2: "2024-12-08 to 2024-12-14",
          country: ["India"],
          sort: "rating",
          isOnline: "Yes",
          language: ["English", "Hindi", "Punjabi"],
        },
        {
          id: "2",
          name: "Dr. Amrita Sharma",
          title: "Cardiologist",
          nearestApp: "2024-10-05",
          rating: 4.7,
          fees60min: 200,
          fees30min: 120,
          numReviews: 60,
          interests: [
            "Heart Disease",
            "Hypertension",
            "Cholesterol",
            "Arrhythmia",
          ],
          speciality: "Cardiology",
          gender: "Female",
          todayDate: "2024-12-18",
          thisWeek: "2024-12-18 to 2024-12-24",
          dateRange1: "2024-12-01 to 2024-12-07",
          dateRange2: "2024-12-08 to 2024-12-14",
          country: ["India"],
          sort: "nearestApp",
          isOnline: "No",
          language: ["English", "Hindi"],
        },
        {
          id: "3",
          name: "Dr. Mona Hassan",
          title: "Dermatologist",
          nearestApp: "2024-10-10",
          rating: 4.8,
          fees60min: 180,
          fees30min: 110,
          numReviews: 70,
          interests: ["Acne", "Eczema", "Psoriasis", "Skin Cancer"],
          speciality: "Dermatology",
          gender: "Female",
          todayDate: "2024-12-18",
          thisWeek: "2024-12-18 to 2024-12-24",
          dateRange1: "2024-12-01 to 2024-12-07",
          dateRange2: "2024-12-08 to 2024-12-14",
          country: ["India", "UAE"],
          sort: "rating",
          language: ["English", "Hindi", "Arabic"],
          isOnline: "Yes",
        },
        {
          id: "4",
          name: "Dr. Pulkit Verma",
          title: "Pediatrician",
          nearestApp: "2024-10-15",
          rating: 4.9,
          fees60min: 160,
          fees30min: 90,
          numReviews: 80,
          interests: [
            "Child Development",
            "Vaccinations",
            "Nutrition",
            "Asthma",
          ],
          speciality: "Pediatrics",
          gender: "Male",
          todayDate: "2024-12-18",
          thisWeek: "2024-12-18 to 2024-12-24",
          dateRange1: "2024-12-01 to 2024-12-07",
          dateRange2: "2024-12-08 to 2024-12-14",
          country: ["India", "USA"],
          sort: "nearestApp",
          language: ["English", "Hindi"],

          isOnline: "No",
        },
        {
          id: "5",
          name: "Dr. Saket Juneja",
          title: "Orthopedic Surgeon",
          nearestApp: "2024-10-15",
          rating: 4.9,
          fees60min: 160,
          fees30min: 90,
          numReviews: 80,
          interests: [
            "Child Development",
            "Vaccinations",
            "Nutrition",
            "Asthma",
          ],
          speciality: "Orthopedics",
          gender: "Male",
          todayDate: "2024-12-18",
          thisWeek: "2024-12-18 to 2024-12-24",
          dateRange1: "2024-12-01 to 2024-12-07",
          dateRange2: "2024-12-08 to 2024-12-14",
          country: ["India", "USA"],
          sort: "nearestApp",
          language: ["English", "Hindi"],

          isOnline: "No",
        }
      ];

      setDoctors(data);
      setIsLoading(false);
    } catch (err: any) {
      setError(err.message);
      setIsLoading(false);
    }
  };

  useEffect(() => {
    if (doctors.length === 0) {
      fetchDoctors();
    }
  }, [doctors]);

  return (
    <DoctorContext.Provider value={{ doctors, isLoading, error, fetchDoctors }}>
      {children}
    </DoctorContext.Provider>
  );
};

export const useDoctorContext = () => {
  const context = useContext(DoctorContext);
  if (!context) {
    throw new Error("useDoctorContext must be used within a DoctorProvider");
  }
  return context;
};
