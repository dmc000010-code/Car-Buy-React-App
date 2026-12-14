import { createContext, useContext, useMemo, useState } from "react";
import { useFetch } from "./useFetch";

const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
  const { data, loading, error, refetch } = useFetch(
    "http://localhost:3000/brands",
  );

  // const value = useMemo(
  //     () => ({data, loading, error, refetch}), [data, loading, error, refetch]
  // );

  const INITIAL_CARS = data || [];

  const [selectedBrands, setSelectedBrands] = useState([]);
  const handleBrandChange = (brand) => {
    setSelectedBrands((prevSelected) =>
      prevSelected.includes(brand)
        ? prevSelected.filter((b) => b !== brand)
        : [...prevSelected, brand],
    );
  };

  const filteredCars = useMemo(() => {
    return selectedBrands.length > 0
      ? INITIAL_CARS.filter((car) => selectedBrands.includes(car.brand))
      : INITIAL_CARS;
  }, [INITIAL_CARS, selectedBrands]);

  const contextValue = useMemo(
    () => ({
      data,
      loading,
      error,
      refetch,
      selectedBrands,
      handleBrandChange,
      filteredCars,
    }),
    [data, loading, error, refetch, selectedBrands, filteredCars],
  );

  return (
    <DataContext.Provider
      value={contextValue}
    >
      {children}
    </DataContext.Provider>
  );
};

const useGlobalData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error("useGlobalData must be used within a DataProvider");
  }
  return context;
};

export const useDataContext = useGlobalData;
