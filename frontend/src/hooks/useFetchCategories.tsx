import { useEffect, useState } from "react";

type Category = {
    name: string;
    subcategories: Subcategory[];
};

type Subcategory = {
    name: string;
    subcategories: Subcategory[];
};

export const useFetchCategories = () => {
    const [categories, setCategories] = useState<Category[]>([]);  // useState hook to store the fetched categories
    const [error, setError] = useState<string | null>(null); // useState hook to store the error message
    const [isLoading, setIsLoading] = useState<boolean>(true); // useState hook to store the loading state
  
    useEffect(() => {
      const fetchCategories = async () => {
        try {
          const response = await fetch("/api/categories"); // path to retrieve categories from the backend
          console.log("Response", response);
  
          if (response.ok) {
            const data = await response.json();
            const sanitizedData = data.map((category: any) => ({
              name: category.name,
              subcategories: category.subcategories,
            }));
            setCategories(sanitizedData as Category[]);
          } else {
            console.error("Error fetching categories", response);
            setError(`Error fetching categories: ${response.statusText}`);
          }
        } catch (error) {
          console.error("Error fetching categories", error);
          setError("Error fetching categories.");
        } finally {
          setIsLoading(false);
        }
      };
  
      fetchCategories();
    }, []);
  
    return { categories, error, isLoading };
  };