import { STORAGE_KEY } from "../constants";

export const loadExpenses = () => {
    try{
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
        return [];
    }
};

export const saveExpenses = (expenses) => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(expenses));
};

