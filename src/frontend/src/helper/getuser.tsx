import { AuthToken, GetOrDeleteOptions } from "./auth";

export async function GetUser(API_URL:string|undefined,requestOptions:string) {
 
  // get token
  const authToken = await AuthToken();

  let isAuthenticated=true;
  
  if (!authToken) {
    isAuthenticated=false;
    return isAuthenticated;
  }

  const option = GetOrDeleteOptions(authToken,requestOptions);

  const response = await fetch(`${API_URL}`, option);
  const data = await response.json();
  // await new Promise((resolve) => setTimeout(resolve, 100));
  return await data;
}