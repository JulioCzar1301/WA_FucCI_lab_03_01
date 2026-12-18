const greeting = "world";

export const hello = (world: string = greeting): string => {
    if (world === "WebAcademy") {
        return "Hi webacademy!";
    }
    return `Hello ${world}!`;
}