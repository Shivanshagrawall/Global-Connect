import { isValidUsername } from "6pp";


export const usernameValidator = (username) => {
    if(!isValidUsername(username))
    return {inValid: false, errorMessage: "Username is Invalid",};  
}