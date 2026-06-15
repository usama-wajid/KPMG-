export interface IStepperConfig {
  text: string;
  successText: string;
  finished: boolean;
}

export interface IUser {
  firstName: string | null;
  lastName: string | null;
  email: string;
  walletAddress: string;
  verificationStatus?: boolean;
  verificationLevel?: string;
  merkleRoot?: string;
  nullifierHash?: string;
  proof?: string;
  
}

export interface InfoItemProps {
  label: string;
  value: string;
  icon?: string;
}

export interface IDocumentData {
  UID: string;
  DocHash: string;
  UploadedDate: string;
  Version: string;
  FileSize: string;
}

export interface IAttessation {
  length: number;
  UID: string;
  status: boolean;
  schema: string;
  email: string;
  creator: string;
  recipient: string;
  time: string;
  expirationTime: string;
  revocable: boolean;
  refUID: string;
  name: string;
  description: string;
  tags: string[];
  size: number;
  attestationType: string;
  attestationData: IAttessation[];
  type: string;
  docHash: string;
  document: null | string;
  documentType: null | string;
  version: number;
  textHash: string | null;
  text: string | null;
  age: string;
  verifyOnEAS: string;
  dateCreated: string;
  lastModified: string;
  merkleRoot: string;
  nullifierHash: string;
  proof: string;
  verificationLevel: string;
  totalVersions: number;
  latestAttestation?: IAttessation;
  attestations?: IAttessation[];
}
