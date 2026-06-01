async function fetchWithRetry(url, maxRetries = 3) {
    for(let attempt = 0; attempt < maxRetries; attempt++) {
        try {
            const response = await fetch(url);

            if (!response.ok) {
                throw new Error(`HTTP Error: ${response.status}`);
            }

            const data = await response.json();
            return data;
        } catch (error) {
            if (attempt === maxRetries - 1) {
                throw new Error(`Failed to fetch '${url}' after ${maxRetries} attempts!`);
            }

            const delay = 100 *( 2 ** (attempt));
            await new Promise(resolve => setTimeout(resolve,delay));
        }
    }
}
module.exports = fetchWithRetry;