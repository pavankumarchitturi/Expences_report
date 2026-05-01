const KEY = "expenses";

export const loadExpenses = () => {
    try{
        return JSON.parse(localStorage.getItem(KEY)) || [];
    } catch {
        return [];
    }
};

export const saveExpenses = (expenses) => {
    localStorage.setItem(KEY, JSON.stringify(expenses));
}