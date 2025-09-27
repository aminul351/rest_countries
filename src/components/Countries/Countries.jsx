import React, { use, useState } from 'react';
import './countries.css'
import Country from '../Country/Country';

const Countries = ({ countriesPromise }) => {

    const countries = use(countriesPromise)
    // console.log(countries);


    //visited countries part
    const [visitedCountries, setVisitedCountries] = useState([])

    const handleVisitedCountries = (country) => {
        // use spread operator - better function
        const newVisitedCountry = [...visitedCountries, country]
        setVisitedCountries(newVisitedCountry)
    }

    // flag collect 
    const [visitedCountriesFlag, setVisitedCountriesFlag] = useState([])
    const handleVisitedCountriesFlag = (countryFlag) => {
        const newFlag = [...visitedCountriesFlag, countryFlag]
        setVisitedCountriesFlag(newFlag)
    }

    console.log(visitedCountriesFlag);

    return (
        <div>
            <h2>all the countries : {countries.length}</h2>

            {/* visited countries  */}
            <div>
                <h2>traveled so far : {visitedCountries.length}</h2>
                {
                    visitedCountries.map(visitedCountry => <li>{visitedCountry.name.common}</li>)
                }
            </div>

            {/* flag  */}
            <div>
                <h2>total flag : {visitedCountriesFlag.length}</h2>
            </div>

            <div className='countries'>
                {
                    countries.map(country => <Country
                        key={country.name.common}
                        country={country}
                        handleVisitedCountries={handleVisitedCountries}
                        handleVisitedCountriesFlag={handleVisitedCountriesFlag}
                    >
                    </Country>)
                }
            </div>
        </div>
    );
};

export default Countries;