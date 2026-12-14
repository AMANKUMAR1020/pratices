import { useState } from "react";

interface ProfileDataProps {
    albumId: number;
    id: number;
    title: string;
    url: string;
    thumbnailUrl: string;
}

const HorizontalImageSlide = () => {
    const [data, setData] = useState<ProfileDataProps[]>([]);
    // const [data, setData] = useState<ProfileDataProps>([]);
    const [error, setError] = useState<string>('');

        const fetchData = async () => {
            try {
                const response = await fetch('https://jsonplaceholder.typicode.com/albums/1/photos');
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const jsonData: ProfileDataProps[] = await response.json();
                setData(jsonData);
            } catch (e) {
                setError('Failed to fetch data');
            }
        };

        fetchData();

    return (
        <div className="justify-center place-items-center m-5 p-5">
            {error && <div className="m-2 p-2 text-red-600 font-semibold">{error}</div>}
            <div className="flex overflow-x-auto">
                {data.map(item => (
                    <div key={item.id} className="w-full h-52 m-1 p-1 flex-col">
                        <img src={item.url} alt={item.title} className="m-5 p-5 w-10 h-10" />
                    </div>
                ))}
            </div>
        </div>
    );
}

export default HorizontalImageSlide;









// import { useEffect, useState } from "react";

// interface ProfileDataProps {
//     albumId: number;
//     id: number;
//     title: string;
//     url: string;
//     thumbnailUrl: string;
// }

// const Horizontal_Image_Slide = () => {
//     const [data, setData] = useState<ProfileDataProps[]>([]);
//     const [error, setError] = useState('');

//     useEffect(() => {
//         const fetchData = async () => {
//             try {
//                 const response = await fetch('https://jsonplaceholder.typicode.com/albums/1/photos');
//                 const jsonData: ProfileDataProps = await response.json();
//                 setData(jsonData);
//             } catch (e) {
//                 setError('Failed to fetch data');
//             }
//         };

//         fetchData();
//     }, []);

//     return (
//         <div className="justify-center place-items-center m-5 p-5">
//             {error && <div className="m-2 p-2 text-red-600 font-semibold">{error}</div>}
//             <div className="flex overflow-x-auto">
//                 {data.map(item => (
//                     <div key={item.id} className="w-full h-52 m-1 p-1 flex-col">
//                         <img src={item.url} alt={item.title} className="m-5 p-5 w-10 h-10" />
//                     </div>
//                 ))}
//             </div>
//         </div>
//     );
// }

// export default Horizontal_Image_Slide;
