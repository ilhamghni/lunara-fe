export type AnalyticsChatReq = {
  question: string;
};

export type CustomChartData = {
  data: Array<Record<string, string | number>>;
  columns: string[];
  count: number;
};

export type DataSource = {
  primary_table: string;
  x_field?: string;
  y_field: string;
  x_table?: string;
  y_table?: string;
  aggregation: string;
  group_by_field?: string;
  calculated_fields?: Record<string, string>;
  time_grouping?: {
    type: string;
    field: string;
    format?: string;
  };
  join_config?: {
    join_type?: string;
    join_condition?: string;
    union_tables?: string[];
  };
  filters?: Record<string, string | number | boolean>;
  date_field?: string;
  date_start?: string;
  date_end?: string;
};

export type AnalyticsChatRes = {
  success: boolean;
  type: string;
  message?: string;
  answer?: string;
  key_insights?: string[];
  requires_chart: boolean;
  chart_data?: CustomChartData;
  chart_config?: DataSource;
  chart_type?: string;
  chart_title?: string;
  error_details?: string;
};
