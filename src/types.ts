export type User = {
  id: number;
  username: string;
  firstName?: string;
  lastName?: string;
  token?: string;
};

export type Task = {
  id: number;
  title: string;
  completed: boolean;
  userId: number;
};

export type ReportResult = {
  total: number;
  completed: number;
  pending: number;
  titleCharacters: number;
  heavyScore: number;
};
