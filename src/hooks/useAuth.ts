import { useState } from "react"

export const useAuth = () => {
    const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);
    //TO-DO create API call to verify user is authenticated and return that state or error

    return {isAuthenticated, setIsAuthenticated}
}