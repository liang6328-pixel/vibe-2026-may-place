document.addEventListener('DOMContentLoaded', () => {
    const countrySelect = document.getElementById('country-select');
    const cityDisplay = document.getElementById('city-display');
    let countriesData = [];

    const recommendedMonths = {
        "Paris": "April to June",
        "New York City": "September to October",
        "Barcelona": "May to June",
        "Hong Kong": "October to December",
        "Rome": "April to June",
        "London": "May to June",
        "Cancun": "December to April",
        "Bangkok": "November to February",
        "Berlin": "May to September",
        "Tokyo": "March to May",
        "Toronto": "June to September",
        "Rio de Janeiro": "December to March",
        "Sydney": "September to November",
        "Delhi": "October to March",
        "Moscow": "June to August",
        "Seoul": "April to June",
        "Bali": "April to October",
        "Istanbul": "April to May",
        "Mecca": "Varies (based on Islamic calendar)",
        "Cairo": "October to April",
        "Buenos Aires": "March to May",
        "Vienna": "April to May",
        "Brussels": "May to September",
        "Santiago": "September to November",
        "Bogota": "December to March",
        "Dubrovnik": "May to June",
        "Prague": "May to September",
        "Copenhagen": "June to August",
        "Helsinki": "June to August",
        "Athens": "April to June",
        "Budapest": "March to May",
        "Dublin": "June to August",
        "Kuala Lumpur": "December to February",
        "Marrakech": "March to May",
        "Amsterdam": "April to May",
        "Auckland": "December to March",
        "Oslo": "June to August",
        "Lima": "December to April",
        "Manila": "December to April",
        "Krakow": "May to June",
        "Lisbon": "March to May",
        "Singapore": "February to April",
        "Cape Town": "December to February",
        "Stockholm": "June to August",
        "Zurich": "June to August",
        "Taipei": "November to April",
        "Dubai": "November to March",
        "Hanoi": "October to December",
        "Canberra": "September to November"
    };

    const recommendedFlights = {
        "Paris": "Singapore Airlines",
        "New York City": "Singapore Airlines",
        "Barcelona": "Singapore Airlines",
        "Hong Kong": "Scoot",
        "Rome": "Singapore Airlines",
        "London": "British Airways",
        "Cancun": "Multiple carriers",
        "Bangkok": "Thai Airways",
        "Berlin": "Scoot",
        "Tokyo": "ANA",
        "Toronto": "Air Canada",
        "Rio de Janeiro": "Multiple carriers",
        "Sydney": "Qantas",
        "Delhi": "Vistara",
        "Moscow": "Aeroflot",
        "Seoul": "Korean Air",
        "Bali": "Garuda Indonesia",
        "Istanbul": "Turkish Airlines",
        "Mecca": "Saudia",
        "Cairo": "EgyptAir",
        "Buenos Aires": "Multiple carriers",
        "Vienna": "Austrian Airlines",
        "Brussels": "Singapore Airlines",
        "Santiago": "LATAM Airlines",
        "Bogota": "Multiple carriers",
        "Dubrovnik": "Multiple carriers",
        "Prague": "Multiple carriers",
        "Copenhagen": "Singapore Airlines",
        "Helsinki": "Finnair",
        "Athens": "Scoot",
        "Budapest": "Multiple carriers",
        "Dublin": "Multiple carriers",
        "Kuala Lumpur": "AirAsia",
        "Marrakech": "Multiple carriers",
        "Amsterdam": "KLM",
        "Auckland": "Air New Zealand",
        "Oslo": "Multiple carriers",
        "Lima": "Multiple carriers",
        "Manila": "Cebu Pacific",
        "Krakow": "Multiple carriers",
        "Lisbon": "Multiple carriers",
        "Singapore": "N/A",
        "Cape Town": "Singapore Airlines",
        "Stockholm": "Singapore Airlines",
        "Zurich": "SWISS",
        "Taipei": "EVA Air",
        "Dubai": "Emirates",
        "Hanoi": "Vietnam Airlines",
        "Canberra": "Qantas"
    };

    const tripPlans = {
        "Paris": `
            <h3>Sample 3-Day Trip to Paris</h3>
            <p><strong>Day 1:</strong> Arrive in Paris, check into your hotel. Visit the Eiffel Tower and take a cruise on the Seine.</p>
            <p><strong>Day 2:</strong> Explore the Louvre Museum, walk through the Tuileries Garden, and visit the Notre-Dame Cathedral.</p>
            <p><strong>Day 3:</strong> Visit the Palace of Versailles and explore the gardens. Enjoy a farewell dinner in the evening.</p>
        `,
        "Tokyo": `
            <h3>Sample 3-Day Trip to Tokyo</h3>
            <p><strong>Day 1:</strong> Arrive in Tokyo, check into your hotel. Visit the Shibuya Crossing and explore the Shinjuku Gyoen National Garden.</p>
            <p><strong>Day 2:</strong> Visit the Senso-ji Temple, explore the Asakusa district, and take a Sumida River cruise.</p>
            <p><strong>Day 3:</strong> Visit the Meiji Shrine, explore the Harajuku district, and enjoy a farewell dinner in the evening.</p>
        `,
        "London": `
            <h3>Sample 3-Day Trip to London</h3>
            <p><strong>Day 1:</strong> Arrive in London, check into your hotel. Visit the Tower of London and see the Crown Jewels.</p>
            <p><strong>Day 2:</strong> Explore the British Museum, walk through Hyde Park, and watch a show in the West End.</p>
            <p><strong>Day 3:</strong> Visit Buckingham Palace, see the Changing of the Guard, and take a ride on the London Eye.</p>
        `,
        "Sydney": `
            <h3>Sample 3-Day Trip to Sydney</h3>
            <p><strong>Day 1:</strong> Arrive in Sydney, check into your hotel. Visit the Sydney Opera House and climb the Sydney Harbour Bridge.</p>
            <p><strong>Day 2:</strong> Relax on Bondi Beach, take a coastal walk to Coogee, and explore The Rocks district.</p>
            <p><strong>Day 3:</strong> Take a ferry to Manly Beach, visit Taronga Zoo, and enjoy a farewell dinner with a view of the harbour.</p>
        `,
        "Rome": `
            <h3>Sample 3-Day Trip to Rome</h3>
            <p><strong>Day 1:</strong> Arrive in Rome, check into your hotel. Visit the Colosseum, Roman Forum, and Palatine Hill.</p>
            <p><strong>Day 2:</strong> Explore Vatican City, including St. Peter's Basilica and the Vatican Museums. See the Sistine Chapel.</p>
            <p><strong>Day 3:</strong> Toss a coin in the Trevi Fountain, walk up the Spanish Steps, and explore the Pantheon. Enjoy a final Italian meal.</p>
        `,
        "Bangkok": `
            <h3>Sample 3-Day Trip to Bangkok</h3>
            <p><strong>Day 1:</strong> Arrive in Bangkok, check into your hotel. Visit the Grand Palace and Wat Phra Kaew (Temple of the Emerald Buddha).</p>
            <p><strong>Day 2:</strong> Explore the floating markets, visit Wat Arun (Temple of Dawn), and take a long-tail boat ride on the canals.</p>
            <p><strong>Day 3:</strong> Shop at Chatuchak Weekend Market, get a traditional Thai massage, and enjoy the city's vibrant street food scene.</p>
        `,
        "New York City": `
            <h3>Sample 3-Day Trip to New York City</h3>
            <p><strong>Day 1:</strong> Arrive in NYC, check into your hotel. Walk through Times Square and see a Broadway show.</p>
            <p><strong>Day 2:</strong> Visit the Statue of Liberty and Ellis Island, walk across the Brooklyn Bridge, and explore Central Park.</p>
            <p><strong>Day 3:</strong> Go to the top of the Empire State Building or Top of the Rock, visit the Metropolitan Museum of Art, and enjoy a final slice of New York pizza.</p>
        `,
        "Dubai": `
            <h3>Sample 3-Day Trip to Dubai</h3>
            <p><strong>Day 1:</strong> Arrive in Dubai, check into your hotel. Go to the top of the Burj Khalifa and watch the Dubai Fountain show.</p>
            <p><strong>Day 2:</strong> Explore the Dubai Mall, visit the historic Al Fahidi neighborhood, and take an abra (water taxi) across Dubai Creek.</p>
            <p><strong>Day 3:</strong> Go on a desert safari with dune bashing, camel riding, and a traditional Bedouin dinner. Enjoy some last-minute shopping.</p>
        `,
        "Berlin": `
            <h3>Sample 3-Day Trip to Berlin</h3>
            <p><strong>Day 1:</strong> Arrive in Berlin, check into your hotel. Visit the Brandenburg Gate and the Reichstag Building.</p>
            <p><strong>Day 2:</strong> Explore Museum Island, see the remnants of the Berlin Wall at the East Side Gallery, and visit Checkpoint Charlie.</p>
            <p><strong>Day 3:</strong> Take a walking tour to learn about the city's history, relax in the Tiergarten, and enjoy Berlin's diverse food scene.</p>
        `,
        "Seoul": `
            <h3>Sample 3-Day Trip to Seoul</h3>
            <p><strong>Day 1:</strong> Arrive in Seoul, check into your hotel. Visit Gyeongbokgung Palace and explore the Bukchon Hanok Village.</p>
            <p><strong>Day 2:</strong> Go up N Seoul Tower for panoramic views, shop in the Myeongdong district, and try Korean BBQ.</p>
            <p><strong>Day 3:</strong> Visit the DMZ (Demilitarized Zone) for a unique historical experience, explore Insadong, and enjoy a traditional tea house.</p>
        `,
        "Istanbul": `
            <h3>Sample 3-Day Trip to Istanbul</h3>
            <p><strong>Day 1:</strong> Arrive in Istanbul, check into your hotel. Visit the Blue Mosque, Hagia Sophia, and the Hippodrome.</p>
            <p><strong>Day 2:</strong> Explore the Grand Bazaar and the Spice Bazaar. Take a Bosphorus cruise to see the city from the water.</p>
            <p><strong>Day 3:</strong> Visit Topkapi Palace, explore the vibrant Karakoy district, and enjoy a traditional Turkish bath (hammam).</p>
        `,
        "Kuala Lumpur": `
            <h3>Sample 3-Day Trip to Kuala Lumpur</h3>
            <p><strong>Day 1:</strong> Arrive in Kuala Lumpur, check into your hotel. Visit the Petronas Twin Towers and explore the KLCC Park.</p>
            <p><strong>Day 2:</strong> Visit the Batu Caves, explore the Merdeka Square, and see the Sultan Abdul Samad Building.</p>
            <p><strong>Day 3:</strong> Shop at the Central Market, explore the Jalan Alor food street, and enjoy the views from the KL Tower.</p>
        `,
        "Amsterdam": `
            <h3>Sample 3-Day Trip to Amsterdam</h3>
            <p><strong>Day 1:</strong> Arrive in Amsterdam, check into your hotel. Take a canal cruise and explore the Jordaan district.</p>
            <p><strong>Day 2:</strong> Visit the Rijksmuseum and the Van Gogh Museum. Walk through the Vondelpark.</p>
            <p><strong>Day 3:</strong> Visit the Anne Frank House, explore the De Pijp neighborhood, and visit the Albert Cuyp Market.</p>
        `
    };

    function populateCountries(countries) {
        countries.sort((a, b) => {
            const nameA = a.name.common.toUpperCase();
            const nameB = b.name.common.toUpperCase();
            if (nameA < nameB) return -1;
            if (nameA > nameB) return 1;
            return 0;
        });

        countries.forEach(country => {
            const option = document.createElement('option');
            option.value = country.name.common;
            option.textContent = country.name.common;
            countrySelect.appendChild(option);
        });
    }

    const storedCountries = localStorage.getItem('countries');

    if (storedCountries) {
        countriesData = JSON.parse(storedCountries);
        populateCountries(countriesData);
    } else {
        fetch('https://raw.githubusercontent.com/mledoze/countries/master/countries.json')
            .then(response => response.json())
            .then(countries => {
                countriesData = countries;
                localStorage.setItem('countries', JSON.stringify(countries));
                populateCountries(countries);
            })
            .catch(error => {
                console.error('Error fetching country data:', error);
                cityDisplay.textContent = 'Failed to load country data. Please try again later.';
            });
    }

    countrySelect.addEventListener('change', () => {
        const selectedCountryName = countrySelect.value;
        if (selectedCountryName) {
            const selectedCountry = countriesData.find(country => country.name.common === selectedCountryName);
            if (selectedCountry && selectedCountry.capital && selectedCountry.capital.length > 0) {
                const capital = selectedCountry.capital[0];
                let lat, lon;

                if (selectedCountry.capitalInfo && selectedCountry.capitalInfo.latlng) {
                    lat = selectedCountry.capitalInfo.latlng[0];
                    lon = selectedCountry.capitalInfo.latlng[1];
                } else if (selectedCountry.latlng) {
                    lat = selectedCountry.latlng[0];
                    lon = selectedCountry.latlng[1];
                } else {
                    cityDisplay.innerHTML = `<p>Sorry, we don't have location data for the capital of <strong>${selectedCountryName}</strong>.</p>`;
                    return;
                }

                cityDisplay.innerHTML = `<p>Loading data for ${capital}...</p>`;

                const wikiUrl = `https://en.wikipedia.org/api/rest_v1/page/summary/${capital}`;
                const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true`;

                Promise.all([
                    fetch(wikiUrl).then(response => response.ok ? response.json() : Promise.reject(`Wikipedia API request failed with status ${response.status}`)),
                    fetch(weatherUrl).then(response => response.ok ? response.json() : Promise.reject(`Weather API request failed with status ${response.status}`))
                ])
                .then(([wikiData, weatherData]) => {
                    const summary = wikiData.extract || 'No summary available.';
                    const temperature = (weatherData.current_weather && weatherData.current_weather.temperature !== undefined)
                        ? `${weatherData.current_weather.temperature}°C`
                        : 'N/A';

                    const area = (selectedCountry.area !== undefined && selectedCountry.area !== null)
                        ? `${Number(selectedCountry.area).toLocaleString()} km²`
                        : 'N/A';
                    
                    const recommendedMonth = recommendedMonths[capital] || 'Varies by season';
                    const recommendedFlight = recommendedFlights[capital] || 'Check major airlines';
                    const tripPlan = tripPlans[capital] || '<p>No sample trip plan available.</p>';

                    cityDisplay.innerHTML = `
                        <h2>${capital}</h2>
                        <p><strong>${selectedCountryName}</strong></p>
                        <p><strong>Country Size:</strong> ${area}</p>
                        <p><strong>Current Temperature in ${capital}:</strong> ${temperature}</p>
                        <p><strong>Recommended month to visit:</strong> ${recommendedMonth}</p>
                        <p><strong>Recommended flight from Singapore:</strong> ${recommendedFlight}</p>
                        <hr>
                        ${tripPlan}
                        <hr>
                        <p>${summary}</p>
                        <div id="disqus_thread"></div>
                    `;

                    // Load Disqus comments
                    window.disqus_config = function () {
                        this.page.url = window.location.href;
                        this.page.identifier = capital;
                    };
                    
                    if (window.DISQUS) {
                        window.DISQUS.reset({
                            reload: true,
                            config: window.disqus_config
                        });
                    } else {
                        (function() { // DON'T EDIT BELOW THIS LINE
                            var d = document, s = d.createElement('script');
                            s.src = 'https://leon-chen.disqus.com/embed.js';
                            s.setAttribute('data-timestamp', +new Date());
                            (d.head || d.body).appendChild(s);
                        })();
                    }
                })
                .catch(error => {
                    console.error('Error fetching city data:', error);
                    cityDisplay.innerHTML = `<p>Sorry, we couldn't fetch all the data for ${capital}.</p>`;
                });

            } else {
                cityDisplay.innerHTML = `<p>Sorry, we don't have data for the capital of <strong>${selectedCountryName}</strong>.</p>`;
            }
        } else {
            cityDisplay.innerHTML = '';
        }
    });
});
