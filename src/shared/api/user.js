import { post } from "./index.js"

export function FetchUserInventory(){
    let testdata = localStorage.getItem('test/userInventory')
    if(testdata != null) {
        try {
            testdata = JSON.parse(testdata);
        } catch {}
    }

    return post('user/fetchInventory').test(testdata)
}

export function SaveUserInventory(inventory){
    localStorage.setItem('test/userInventory', JSON.stringify(inventory));
}