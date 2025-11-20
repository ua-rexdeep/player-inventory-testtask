import * as user from "./user.js";

export function post(event, data){
    let testRetVal;

    const promise = new Promise((done, reject) => {
        const delay = Math.random()*1300+200
        setTimeout(() => {
            testRetVal !== null ? done(testRetVal) : reject(new Error("No response"));
        }, delay);
    })

    promise.test = (retVal) => {
        testRetVal = retVal
        return promise;
    }

    return promise;
}

export default {
    post,
    user,
}