const API_BASE_URL ="https://55c7s6pssb.execute-api.eu-west-2.amazonaws.com/prod"


export async function fetchRankings() {
   
    // Make GET request to /rankings endpoint
    // Convert response to JSON
    // Return the data

    try {
    const response = await fetch(`${API_BASE_URL}/rankings`);
    if (!response.ok) {
      throw new Error(`Response status: ${response.status}`);
    }

    const result = await response.json();
    return result;
  } catch (error) {
    console.error(error.message);
    throw error;
  }
}