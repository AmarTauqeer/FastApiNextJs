import { AuthToken, GetOrDeleteOptions } from "./auth";

export type requestDataType={
    id:{
      id:string
    }
}

export async function DeleteData(API_URL:string|undefined, requestData:requestDataType) {

 // get token
  const authToken = await AuthToken();

  let isAuthenticated=true;
  
  if (!authToken) {
    isAuthenticated=false;
    return isAuthenticated;
  }
  const id =parseInt(requestData.id.id);

  const options =GetOrDeleteOptions(authToken,"DELETE");

  const response = await fetch(`${API_URL}${id}`, options);
  // await new Promise((resolve) => setTimeout(resolve, 100));
  return response;
}