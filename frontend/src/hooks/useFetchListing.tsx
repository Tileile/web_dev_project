import { useEffect, useReducer, useState } from "react";

interface Payload {
  title: string;
  price: number;
  description: string;
  location: string;
  tags: string[];
  condition: string;
  mainCategory: string;
  subCategory1: string;
  subCategory2: string;
  images: { id: string; src: string }[];
  imageFiles?: File[];
  error?: string;
}

const baseURL = 'http://localhost:4000'; // Change this for production.

export const useFetchListing = (id: string | undefined, dispatch: React.Dispatch<Action>) => {
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchListing = async () => {
      if (!id) return; // Avoid fetching if id is undefined

      try {
        const res = await fetch(`/api/item/${id}`, {
          method: "GET",
          headers: {
            "Content-Type": "application/json",
          },
        });

        if (!res.ok) {
          throw new Error("Failed to fetch listing");
        }

        const data = await res.json();

        // Format images
        const formattedImages = data.images.map((img: string, index: number) => ({
          id: `img-${index}`,
          src: img.startsWith("http") ? img : `${baseURL}/${img}`,
        }));

        const imageFiles: File[] = [];
        for (let i = 0; i < data.images.length; i++) {
          const imageSrc = data.images[i];
          const imagePath = imageSrc.startsWith("http") ? imageSrc : `${baseURL}/${imageSrc}`;
          try {
            const imageResponse = await fetch(imagePath);
            if (imageResponse.ok) {
              const blob = await imageResponse.blob();
              const file = new File([blob], `image-${i}.jpg`, { type: blob.type});
              imageFiles.push(file);
            } else {
              console.error(`Failed to fetch image ${imageSrc}`);
            }
          } catch (err) {
            console.error(err);
        }
      }

        // Dispatch the data to the reducer
        dispatch({
          type: "SET_INITIAL_STATE",
          payload: {
            title: data.title,
            price: data.price,
            description: data.description,
            location: data.region,
            tags: [...data.tags],
            condition: data.condition,
            mainCategory: data.mainCategory,
            subCategory1: data.subCategory1,
            subCategory2: data.subCategory2,
            images: formattedImages,
            imageFiles: imageFiles
          },
        });

        setLoading(false);
      } catch (err: any) {
        setError(err.message || "Something went wrong");
        setLoading(false);
      }
    };

    fetchListing();
  }, [id, dispatch]);

  return { loading, error };
};