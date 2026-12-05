export type Story = {
  by: string;
  descendants: number;
  id: number;
  kids?: number[];
  score: number;
  time: number;
  title: string;
  type: "story";
  url?: string;
};

export type StoryComment = {
  by?: string;
  id: number;
  kids?: number[];
  parent: number;
  text?: string;
  time: number;
  type: "comment";
  deleted?: boolean;
  dead?: boolean;
};


export type Stories = Story[]

export type InitialStateType = {
  stories: Stories;
  loading: boolean;
  error: string | null;
};
