export interface Admin {
    name: string;
    email: string;
    image: string | null;
    role: string;
    last_active: string
}

export interface LoginArguments {
    email: string;
    password: string;
}