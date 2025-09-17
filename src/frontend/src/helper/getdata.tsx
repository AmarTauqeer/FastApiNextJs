import { AuthToken, GetOrDeleteOptions } from "./auth";

export async function GetData(API_URL:string|undefined) {
 
  // get token
  const authToken:string|undefined = await AuthToken();

  let isAuthenticated=true;
  
  if (!authToken) {
    isAuthenticated=false;
    return isAuthenticated;
  }

  const option = GetOrDeleteOptions(authToken,"GET");

  const response = await fetch(`${API_URL}`, option);
  const data = await response.json();
  // await new Promise((resolve) => setTimeout(resolve, 100));
  return await data;
}