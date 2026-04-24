declare type SearchParamProps = {
    params: { [key: string]: string; // | string[] | undefined;
};
    searchParams: { [key: string]: string | string[] | undefined;};
};

declare type SignupParams = {
    firstName: string;
    secondName: string; 
    address1: string;
    city: string;
    state: string;
    postalCode: string;
    dateOfBirth: string;
    ssn: string;
    email: string;
    password: string;
    
    
};