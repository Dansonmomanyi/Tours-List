import { useEffect, useState } from "react";
import Loading from './loading';
import Tours from './Tours';


const url = 'https://course-api.com/react-tours-project';

function App() {

    const [isLoading, setisLoading] = useState(true)
    const [tours, setTours] = useState([])
    
    // remove a tour by id
    const removeTour = (id) => {
        setTours((prev) => prev.filter((t) => t.id !== id));
    };

    const refreshTours = async () => {
        setisLoading(true);
        try {
            const resp = await fetch('/tours.json');
            if (resp.ok) {
                const data = await resp.json();
                setTours(data);
            } else {
                console.error('Refresh failed: ', resp.status);
            }
        } catch (err) {
            console.error('Refresh error:', err);
        } finally {
            setisLoading(false);
        }
    };

    //Function for fetching the tours from the API url

    useEffect(() => {
        const fetchTours = async () => {
            setisLoading(true);
            try {
                // Try remote API first
                let response = await fetch(url);
                if (!response.ok) {
                    // remote failed, try local fallback
                    throw new Error('Remote API not OK');
                }
                const data = await response.json();
                setTours(data);
            } catch (remoteError) {
                console.warn('Remote fetch failed, falling back to local data:', remoteError.message);
                try {
                    const localResp = await fetch('/tours.json');
                    if (!localResp.ok) throw new Error('Local tours.json fetch failed');
                    const localData = await localResp.json();
                    setTours(localData);
                } catch (localError) {
                    console.error('Both remote and local fetch failed:', localError);
                    setTours([]);
                }
            } finally {
                setisLoading(false);
            }
        };
        fetchTours();
    }, []);

    //The condition for isLoading

    if (isLoading) {
        return (
            <main>
                <Loading />
            </main>
        );
    }

    return (
        <main>
            <Tours tours={tours} removeTour={removeTour} refreshTours={refreshTours} />
        </main>
    );

}

export default App;

