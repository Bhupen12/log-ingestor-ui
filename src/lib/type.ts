export type Log = {
  level: string;
  message: string;
  resourceId: string;
  timestamp: string;
  traceId: string;
  spanId: string;
  commit: string;
  metadata: {
    parentResourceId: string;
  };
};


export type LogSearchParams = {
  message?: string;
  level?: string;
  resourceId?: string;
  traceId?: string;
  spanId?: string;
  commit?: string;
  parentResourceId?: string;

  timestampStart?: string;
  timestampEnd?: string;

  from?: number;
  size?: number;
};

export type LogSearchResponse = {
  total: {
    value: number;
    relation: string;
  };
  results: Log[];
};

export type FiltersState = {
  message: string;
  level: string;
  resourceId: string;
  traceId: string;
  spanId: string;
  commit: string;
  parentResourceId: string;

  timestampStart: string;
  timestampEnd: string;
};

export type PaginationState = {
  from: number;
  size: number;
};

export type ApiState<T> = {
  data: T | null;
  loading: boolean;
  error: string | null;
};