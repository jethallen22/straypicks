export interface IUser {
  id: string;
  token: string;
  username: string;
  password: string;
  firstName: string;
  lastName: string;
  emailAddress: string;
  profileImageURL: string;
  contactNumber: string;
}

export interface CToast {
  type: string;
  title: string;
  description: string;
  isTitleEnabled: boolean;
  isDescriptionEnabled: boolean;
}
