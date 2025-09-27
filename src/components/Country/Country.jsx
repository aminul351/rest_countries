import { useState } from 'react';
import './country.css'

const Country = ({ country, handleVisitedCountries, handleVisitedCountriesFlag }) => {
    const [visited, setVisited] = useState(false)


    const handleVisited = () => {
        // if(visited === true){
        //     setVisited(false)
        // }
        // else {
        //     setVisited(true)
        // }
        setVisited(!visited)
        handleVisitedCountries(country)
        // handleVisitedCountriesFlag(country)


    }

    return (
        <div className={`country ${visited && 'country_visited'}`} >
            <h3>Name : {country.name.common}</h3>
            <img src={country.flags?.png} alt="" />
            <p>Independent : {country.independent ? 'Free' : 'Not Free'} </p>
            <p>Population : {country?.population}</p>
            <button
                className={visited ? 'btn-visited' : 'bnt-non-visited'} // ____for conditional styling____
                onClick={handleVisited}

            >
                {
                    visited ? 'visited' : 'Not Visited'
                }

            </button>

            <button onClick={() => handleVisitedCountriesFlag(country.flags.png)}>
                add visited flag
            </button>

        </div>
    );
};

export default Country;