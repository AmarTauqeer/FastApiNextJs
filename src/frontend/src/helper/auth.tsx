import { cookies } from "next/headers";

export async function AuthToken() {

  const cookie = await cookies();
  // console.log(cookie)
  const authToken = cookie.get("auth-token");
  // console.log(authToken)
  return authToken?.value;

}

export function GetOrDeleteOptions(authToken: string | undefined, getOrDelete: string) {
  const options = {
    method: getOrDelete,
   headers: {
      'Content-Type': "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${authToken}`,
    },
  };
  return options;
}

export function AddOrUpdateOptions(authToken: string, requestData: {}, postOrUpdate: string) {
  const options = {
    method: postOrUpdate,
    headers: {
      'Content-Type': "application/json",
      Accept: "application/json",
      Authorization: `Bearer ${authToken}`,
    },
    body: JSON.stringify(requestData)
  };
  return options;
}