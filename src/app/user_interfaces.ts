export interface User {
  id: number;
  firstName: string;
  lastName: string;
  address: string;
  company: string;
  jobTitle: string;
}

export interface UserListResponse {
  success: boolean,
  data: User[]  
}



export interface AddUserData {
    firstName: string;
    lastName: string;
    company: string;
    address: string;
    jobTitle: string;
    id: number;
    isLocal?: boolean;
  }