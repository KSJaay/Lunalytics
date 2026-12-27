// import type definitions
import type {
  ContextStatusPageLayoutProps,
  ContextStatusPageProps,
  ContextStatusPageSettingsProps,
  StatusPageLayoutMetricsMonitorProps,
} from '../../shared/types/context/status-page';

// import node modules
import { v7 as uuid } from 'uuid';
import { action, makeObservable, observable, toJS } from 'mobx';

// import local files
import {
  defaultStatusValues,
  statusComponents,
} from '../../shared/constants/status';
import { defaultStatusComponents } from '../constant/status';

const getUniqueId = (values: Map<string, ContextStatusPageLayoutProps>) => {
  let id = uuid();

  while (values.get(id)) {
    id = uuid();
  }

  return id;
};

class StatusPageStore {
  layout: Map<string, ContextStatusPageLayoutProps>;
  settings: ContextStatusPageSettingsProps;
  listOfIds: string[];

  constructor() {
    this.layout = observable.map();
    this.settings = {
      font: 'Montserrat',
      theme: 'Auto',
      headerBackground: '#ffffff',
      background: '#ffffff',
      textColor: '#000000',
      highlight: '#159215ff',
      url: '',
      logo: '',
      favicon: '',
      title: '',
      homepageUrl: '',
      isPublic: false,
      hidePaused: false,
    };
    this.listOfIds = [];

    makeObservable(this, {
      layout: observable,
      settings: observable,
      listOfIds: observable,
      setData: action,
      setLayout: action,
      setSettings: action,
      changeValues: action,
      createComponent: action,
      getComponent: action,
      setComponentValue: action,
      removeComponent: action,
      getComponentMonitor: action,
      setMonitorValue: action,
      resetStatusPage: action,
      resetFullStatusPage: action,
      reorderBlocks: action,
    });
  }

  setData = (data: Partial<ContextStatusPageProps>) => {
    this.settings = toJS(data?.settings) || defaultStatusValues;

    const layout = toJS(data?.layout) || defaultStatusComponents;

    for (const component of layout) {
      this.layout.set(component.id, component);
    }

    this.listOfIds = layout.map((component) => component.id);
  };

  setLayout = (layout: ContextStatusPageLayoutProps[]) => {
    if (typeof layout !== 'object' || !Array.isArray(layout)) {
      return;
    }

    const jsLayout = toJS(layout);

    for (const component of jsLayout) {
      this.layout.set(component.id, component);
    }

    this.listOfIds = jsLayout.map((component) => component.id);
  };

  setSettings = (settings: ContextStatusPageSettingsProps) => {
    this.settings = toJS({ ...this.settings, ...settings });
  };

  changeValues = (data: Partial<ContextStatusPageSettingsProps>) => {
    this.setSettings({
      ...this.settings,
      ...data,
    });
  };

  createComponent = (type: string) => {
    // ! Need to move shared files to TypeScript
    const defaultComponent =
      statusComponents[type as keyof typeof statusComponents];

    if (!defaultComponent) {
      return null;
    }

    const id = getUniqueId(this.layout);
    this.layout.set(id, { ...defaultComponent, id });
    this.listOfIds.push(id);
    return id;
  };

  getComponent = (id: string) => {
    const component = this.layout.get(id);

    if (!component) {
      return null;
    }

    return component;
  };

  setComponentValue = (id: string, key: string, value: any) => {
    const component: ContextStatusPageLayoutProps | null =
      this.getComponent(id);

    if (!component) {
      return;
    }

    const currentValue: unknown =
      component[key as keyof ContextStatusPageLayoutProps];
    const isObject =
      typeof currentValue === 'object' &&
      currentValue !== null &&
      !Array.isArray(currentValue);

    Object.assign(component, {
      [key]: isObject ? { ...currentValue, ...value } : value,
    });

    this.layout.set(id, component);
  };

  removeComponent = (id: string) => {
    this.layout.delete(id);
  };

  getComponentMonitor = (componentId: string, monitorId: string) => {
    const component = this.getComponent(componentId);

    if (!component || component.type !== 'metrics') {
      return null;
    }

    return (
      component.monitors.find((monitor) => monitor.id === monitorId) || null
    );
  };

  setMonitorValue = (
    componentId: string,
    monitorId: string,
    key: keyof StatusPageLayoutMetricsMonitorProps,
    value: any
  ) => {
    const component = this.getComponent(componentId);

    if (!component || component.type !== 'metrics') return;

    const monitor = component.monitors.find(
      (monitor) => monitor.id === monitorId
    );

    if (!monitor) return;

    Object.assign(monitor, { [key]: value });

    this.layout.set(componentId, component);
  };

  resetStatusPage = (
    settings: ContextStatusPageSettingsProps,
    layout: ContextStatusPageLayoutProps[]
  ) => {
    this.setData({ settings, layout });
  };

  resetFullStatusPage = () => {
    this.setData({
      settings: defaultStatusValues,
      layout: defaultStatusComponents,
    });
  };

  reorderBlocks = (listOfIds: string[]) => {
    this.listOfIds = listOfIds;
  };

  get layoutItems() {
    return this.listOfIds.flatMap((id): ContextStatusPageLayoutProps[] => {
      const component = this.layout.get(id);
      return component ? [toJS(component)] : [];
    });
  }
}

const statusPage = new StatusPageStore();

const modalStatusPage = new StatusPageStore();

const useStatusPageContext = (isModal: boolean) =>
  isModal ? modalStatusPage : statusPage;

export default useStatusPageContext;
