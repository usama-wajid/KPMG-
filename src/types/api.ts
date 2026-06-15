import { IAttessation, IUser } from './interfaces';

export interface IAttestationById {
  message: string;
  attestationData: IAttessation;
  isUserAttestation: boolean;
  userData: IUser;
}
