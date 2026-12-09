export interface NotificationInputInputType {
  type:
    | 'input'
    | 'password'
    | 'number'
    | 'switch'
    | 'dropdown'
    | 'textarea';
  isDataField?: boolean;
  key: string;
  title: string;
  placeholder?: string;
  subtitle?: {
    text: string;
    link?: string;
  };
  rows?: number;
  defaultValue?: string | number | boolean;
  options?: { id: string | number; name?: string }[];
}

export interface NotificationGroupLayoutType {
  type: 'group';
  items: NotificationInputItemType[];
}

export interface NotificationEmptyInputType {
  type: 'empty';
}

export type NotificationInputItemType =
  | NotificationInputInputType
  | NotificationEmptyInputType;

export type NotificationInputLayoutType =
  | NotificationInputItemType
  | NotificationGroupLayoutType;
